import React, { useState } from "react";
import {
  Alert,
  Button,
  Card,
  Form,
  Input,
  InputNumber,
  Modal,
  Select,
  App,
  Space,
  Switch,
  Table,
  Tag,
} from "antd";
import { Plus, Pencil, RefreshCw } from "lucide-react";
import luckyApi from "../../api/luckyApi";
import loadLuckyCampaigns from "./loadLuckyCampaigns";
import loadLuckyPrizes from "./loadLuckyPrizes";

import { formatLuckyMoney, luckyError, readLuckyDetail, readLuckyResponse } from "./luckyAdminData";
import useLuckyList from "./useLuckyList";

const { TextArea } = Input;
const defaults = { prize_type: "bible", probability: 0, value_amount: 0, sort_order: 0, is_active: true };
const prizeTypes = [
  { value: "scratch", label: "Thẻ cào điện thoại" },
  { value: "money", label: "Tiền chuyển khoản" },
  { value: "bible", label: "Lời Chúa / Kinh Thánh" },
];

export default function LuckyPrizes() {
  const { message } = App.useApp();
  const [form] = Form.useForm();
  const { items, loading, error, reload } = useLuckyList(loadLuckyPrizes, "Không tải được danh sách giải thưởng.");
  const [editor, setEditor] = useState(null);
  const [loadingDetail, setLoadingDetail] = useState(null);
  const [saving, setSaving] = useState(false);
  const [campaigns, setCampaigns] = useState([]);
  const [loadingCampaigns, setLoadingCampaigns] = useState(false);
  const [campaignError, setCampaignError] = useState("");

  const prizeType = Form.useWatch("prize_type", form);

  const loadCampaignOptions = async () => {
    setLoadingCampaigns(true);
    setCampaignError("");
    try {
      const items = await loadLuckyCampaigns();
      setCampaigns(items.filter(({ id }) => id != null));
    } catch (error) {
      setCampaigns([]);
      setCampaignError(
        error.response?.data?.message || error.message || "Không tải được danh sách chiến dịch.",
      );
    } finally {
      setLoadingCampaigns(false);
    }
  };

  const openEditor = async (id) => {
    if (!loadingCampaigns) loadCampaignOptions();
    if (id == null) {
      setEditor({ values: defaults });
      return;
    }

    setLoadingDetail(id);
    try {
      const detail = readLuckyDetail(await luckyApi.getPrizeDetail(id), "prize");
      setEditor({
        id,
        values: {
          ...defaults,
          ...detail,
          campaign_id: Number(detail.campaign_id ?? detail.campaign?.id) || undefined,
          value_amount: Number(detail.value_amount ?? 0),
          probability: Number(detail.probability ?? 0),
          quantity: detail.quantity == null ? undefined : Number(detail.quantity),
          sort_order: Number(detail.sort_order ?? 0),
          is_active: detail.is_active == null ? true : Number(detail.is_active) === 1,
        },
      });
    } catch (err) {
      message.error(luckyError(err, "Không tải được chi tiết giải thưởng."));
    } finally {
      setLoadingDetail(null);
    }
  };

  const handleSave = async (values) => {
    setSaving(true);
    try {
      const payload = {
        ...values,
        value_amount: values.prize_type === "bible" ? 0 : Number(values.value_amount ?? 0),
        probability: Number(values.probability ?? 0),
        quantity: values.quantity ?? null,
        sort_order: Number(values.sort_order ?? 0),
        bible_reference: values.prize_type === "bible" ? values.bible_reference : null,
        bible_content: values.prize_type === "bible" ? values.bible_content : null,
      };
      const response = editor.id
        ? await luckyApi.updatePrize(editor.id, payload)
        : await luckyApi.createPrize(payload);

      readLuckyResponse(response);
      message.success(editor.id ? "Đã cập nhật giải thưởng." : "Tạo giải thưởng thành công.");
      setEditor(null);
      reload();
    } catch (err) {
      message.error(luckyError(err, "Không thể lưu giải thưởng."));
    } finally {
      setSaving(false);
    }
  };

  const campaignOptions = campaigns.map(({ id, name }) => ({
    value: Number(id),
    label: name ? `${name} (#${id})` : `Chiến dịch #${id}`,
  }));
  const currentCampaignId = editor?.values.campaign_id;
  if (currentCampaignId && !campaignOptions.some(({ value }) => value === currentCampaignId)) {
    campaignOptions.push({ value: currentCampaignId, label: `Chiến dịch #${currentCampaignId}` });
  }

  const columns = [
    {
      title: "Giải thưởng",
      dataIndex: "name",
      render: (name, row) => <strong>{name || `Giải thưởng #${row.id}`}</strong>,
    },
    {
      title: "Chiến dịch",
      key: "campaign",
      render: (_, row) => row.campaign_name ?? row.campaign?.name ?? row.campaign_id ?? "—",
    },
    {
      title: "Loại giải",
      dataIndex: "prize_type",
      render: (value) => prizeTypes.find(({ value: type }) => type === value)?.label ?? value ?? "—",
    },
    { title: "Giá trị", dataIndex: "value_amount", render: formatLuckyMoney },
    { title: "Số lượng", dataIndex: "quantity", render: (value) => value ?? "Không giới hạn" },
    {
      title: "Trạng thái",
      dataIndex: "is_active",
      render: (value) => value == null ? "—" : (
        <Tag color={Number(value) === 1 ? "success" : "default"}>
          {Number(value) === 1 ? "Đang bật" : "Đang tắt"}
        </Tag>
      ),
    },
    {
      title: "Thao tác",
      key: "actions",
      render: (_, row) => (
        <Button icon={<Pencil size={15} />} loading={loadingDetail === row.id}
          disabled={loadingDetail !== null} onClick={() => openEditor(row.id)}>
          Xem và sửa
        </Button>
      ),
    },
  ];

  return (
    <div className="lucky-page-content">
      <div className="lucky-section-heading">
        <div>
          <h2>Quản lý giải thưởng</h2>
          <p>Thiết lập cơ cấu giải thưởng cho từng chiến dịch.</p>
        </div>

        <Space wrap>
          <Button icon={<RefreshCw size={15} />} loading={loading} onClick={reload}>Làm mới</Button>
          <Button type="primary" icon={<Plus size={16} />}
            disabled={loadingDetail !== null} onClick={() => openEditor()}>
            Thêm giải thưởng
          </Button>
        </Space>
      </div>

      {error && <Alert type="error" showIcon title={error} />}
      <Card className="lucky-panel-card lucky-table-card">
        <Table
          rowKey="id"
          columns={columns}
          dataSource={items}
          loading={loading}
          scroll={{ x: 850 }}
          locale={{ emptyText: error ? "Không thể hiển thị dữ liệu." : "Chưa có giải thưởng." }}
        />
      </Card>

      <Modal
        title={editor?.id ? "Chi tiết giải thưởng" : "Thêm giải thưởng"}
        open={!!editor}
        onCancel={() => { if (!saving) setEditor(null); }}
        onOk={() => form.submit()}
        confirmLoading={saving}
        okButtonProps={{ disabled: loadingCampaigns }}
        cancelButtonProps={{ disabled: saving }}
        okText="Lưu giải thưởng"
        cancelText="Hủy"
        width={650}
        destroyOnHidden
      >
        <Form
          form={form}
          layout="vertical"
          disabled={saving}
          onFinish={handleSave}
          preserve={false}
          clearOnDestroy
          initialValues={editor?.values}
        >
          {campaignError && (
            <Alert
              type="warning"
              showIcon
              title={campaignError}
              action={<Button size="small" onClick={loadCampaignOptions}>Thử lại</Button>}
              style={{ marginBottom: 16 }}
            />
          )}
          <Form.Item
            name="campaign_id"
            label="Chiến dịch"
            rules={[{ required: true, type: "integer", min: 1, message: "Chọn hoặc nhập ID chiến dịch hợp lệ." }]}
          >
            {campaigns.length || loadingCampaigns ? (
              <Select
                loading={loadingCampaigns}
                showSearch={{ optionFilterProp: "label" }}
                placeholder="Chọn chiến dịch"
                options={campaignOptions}
              />
            ) : (
              <InputNumber min={1} className="lucky-full-input" placeholder="Nhập ID chiến dịch" />
            )}
          </Form.Item>

          <Form.Item
            name="prize_type"
            label="Loại giải thưởng"
            rules={[{ required: true }]}
          >
            <Select
              options={prizeTypes}
            />
          </Form.Item>

          <Form.Item
            name="name"
            label="Tên giải thưởng"
            rules={[
              { required: true, message: "Vui lòng nhập tên giải thưởng." },
            ]}
          >
            <Input placeholder="Ví dụ: Thẻ điện thoại 50.000đ" />
          </Form.Item>

          <Form.Item name="description" label="Mô tả">
            <TextArea rows={2} />
          </Form.Item>

          {prizeType && prizeType !== "bible" && (
            <Form.Item
              name="value_amount"
              label="Giá trị giải thưởng (VNĐ)"
              rules={[{ required: true }]}
            >
              <InputNumber min={0} className="lucky-full-input" />
            </Form.Item>
          )}

          <div className="lucky-form-grid">
            <Form.Item
              name="probability"
              label="Trọng số xác suất"
              rules={[{ required: true, message: "Nhập trọng số." }]}
              extra="Ví dụ 10; đây là trọng số tương đối, không phải phần trăm."
            >
              <InputNumber min={0} step={0.1} className="lucky-full-input" />
            </Form.Item>

            <Form.Item
              name="quantity"
              label="Số lượng tối đa"
              extra="Để trống nếu không giới hạn."
            >
              <InputNumber min={1} className="lucky-full-input" />
            </Form.Item>
          </div>

          {prizeType === "bible" && (
            <>
              <Form.Item name="bible_reference" label="Trích dẫn Kinh Thánh">
                <Input placeholder="Ví dụ: Tv 23,1" />
              </Form.Item>
              <Form.Item name="bible_content" label="Nội dung lời Chúa">
                <TextArea rows={4} />
              </Form.Item>
            </>
          )}

          <Form.Item name="image_url" label="URL hình ảnh">
            <Input placeholder="https://..." />
          </Form.Item>

          <Form.Item name="is_active" label="Kích hoạt giải thưởng" valuePropName="checked">
            <Switch />
          </Form.Item>

          <Form.Item name="sort_order" label="Thứ tự hiển thị">
            <InputNumber min={0} className="lucky-full-input" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
