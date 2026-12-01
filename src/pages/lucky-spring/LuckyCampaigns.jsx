import React, { useState } from "react";
import {
  Button,
  Card,
  Form,
  Input,
  InputNumber,
  Modal,
  Space,
  Switch,
  Table,
  Tag,
  App,
  Alert,
} from "antd";
import { Plus, RefreshCw, CalendarDays, Pencil } from "lucide-react";
import luckyApi from "../../api/luckyApi";
import loadLuckyCampaigns from "./loadLuckyCampaigns";

import { formatLuckyDate, luckyError, readLuckyDetail, readLuckyResponse } from "./luckyAdminData";
import useLuckyList from "./useLuckyList";

const { TextArea } = Input;
const defaults = { min_account_months: 3, show_popup: true, show_banner: true, is_active: false };
const dateInput = (value) => typeof value === "string" ? value.replace(" ", "T").slice(0, 19) : undefined;
const numberInput = (value) => value == null ? undefined : Number(value);

export default function LuckyCampaigns() {
  const { message } = App.useApp();
  const [form] = Form.useForm();
  const { items, loading, error: loadError, reload: loadData } = useLuckyList(
    loadLuckyCampaigns, "Không tải được danh sách chiến dịch.",
  );
  const [saving, setSaving] = useState(false);
  const [editor, setEditor] = useState(null);
  const [loadingDetail, setLoadingDetail] = useState(null);
  const [updatingStatus, setUpdatingStatus] = useState(null);

  const openEdit = async (id) => {
    setLoadingDetail(id);
    try {
      const detail = readLuckyDetail(await luckyApi.getCampaignDetail(id), "campaign");
      setEditor({
        id,
        detail,
        values: {
          ...detail,
          start_at: dateInput(detail.start_at),
          end_at: dateInput(detail.end_at),
          church_id: numberInput(detail.church_id),
          min_account_months: numberInput(detail.min_account_months) ?? 3,
          max_participants: numberInput(detail.max_participants),
          budget_limit: numberInput(detail.budget_limit),
          show_popup: detail.show_popup == null ? defaults.show_popup : Number(detail.show_popup) === 1,
          show_banner: detail.show_banner == null ? defaults.show_banner : Number(detail.show_banner) === 1,
        },
      });
    } catch (err) {
      message.error(luckyError(err, "Không tải được chi tiết chiến dịch."));
    } finally {
      setLoadingDetail(null);
    }
  };

  const handleSave = async (values) => {
    setSaving(true);
    try {
      const { church_id, is_active, ...fields } = values;
      const payload = {
        ...fields,
        ...(church_id == null && !editor.id ? {} : { church_id: church_id ?? null }),
        start_at: editor.values.start_at === values.start_at ? editor.detail?.start_at ?? values.start_at : values.start_at,
        end_at: editor.values.end_at === values.end_at ? editor.detail?.end_at ?? values.end_at : values.end_at,
        min_account_months: Number(values.min_account_months ?? 3),
        max_participants: values.max_participants ?? null,
        budget_limit: values.budget_limit ?? null,
        show_popup: values.show_popup ? 1 : 0,
        show_banner: values.show_banner ? 1 : 0,
      };

      const response = editor.id
        ? await luckyApi.updateCampaign(editor.id, payload)
        : await luckyApi.createCampaign({ ...payload, is_active: is_active ? 1 : 0 });
      readLuckyResponse(response);
      message.success(editor.id ? "Đã cập nhật chiến dịch." : "Tạo chiến dịch thành công.");
      setEditor(null);
      loadData();
    } catch (err) {
      message.error(luckyError(err, "Không thể lưu chiến dịch."));
    } finally {
      setSaving(false);
    }
  };

  const handleToggle = async (record, checked) => {
    setUpdatingStatus(record.id);
    try {
      const response = await luckyApi.updateCampaignStatus(record.id, {
        is_active: checked ? 1 : 0,
      });
      if (response?.success === false) throw new Error(response.message);
      message.success("Đã cập nhật trạng thái chiến dịch.");
      await loadData();
    } catch (error) {
      message.error(
        error.response?.data?.message || error.message || "Không thể cập nhật chiến dịch.",
      );
    } finally {
      setUpdatingStatus(null);
    }
  };

  const columns = [
    {
      title: "Chiến dịch",
      dataIndex: "name",
      key: "name",
      render: (value, record) => (
        <div>
          <strong>{value}</strong>
          <div className="lucky-table-subtext">#{record.id} · {record.slug}</div>
        </div>
      ),
    },
    {
      title: "Thời gian",
      key: "time",
      render: (_, record) => (
        <div className="lucky-table-subtext">
          <div>Bắt đầu: {formatLuckyDate(record.start_at)}</div>
          <div>Kết thúc: {formatLuckyDate(record.end_at)}</div>
        </div>
      ),
    },
    {
      title: "Điều kiện",
      dataIndex: "min_account_months",
      key: "min_account_months",
      render: (value) => `${value ?? 3} tháng tuổi tài khoản`,
    },
    {
      title: "Người tham gia tối đa",
      dataIndex: "max_participants",
      key: "max_participants",
      render: (value) => value || "Không giới hạn",
    },
    {
      title: "Trạng thái",
      dataIndex: "is_active",
      key: "is_active",
      render: (value, record) => (
        <Space>
          <Tag color={Number(value) === 1 ? "success" : "default"}>
            {Number(value) === 1 ? "Đang bật" : "Đang tắt"}
          </Tag>
          <Switch
            aria-label={`Kích hoạt chiến dịch ${record.name}`}
            size="small"
            loading={updatingStatus === record.id}
            disabled={updatingStatus !== null}
            checked={Number(value) === 1}
            onChange={(checked) => handleToggle(record, checked)}
          />
        </Space>
      ),
    },
    {
      title: "Thao tác",
      key: "actions",
      render: (_, record) => (
        <Button icon={<Pencil size={15} />} loading={loadingDetail === record.id}
          disabled={loadingDetail !== null} onClick={() => openEdit(record.id)}>
          Xem và sửa
        </Button>
      ),
    },
  ];

  return (
    <div className="lucky-page-content">
      <div className="lucky-section-heading">
        <div>
          <h2>Quản lý chiến dịch</h2>
          <p>Tạo và quản lý các chương trình Lộc Xuân.</p>
        </div>

        <Space>
          <Button
            icon={<RefreshCw size={15} />}
            onClick={loadData}
            loading={loading}
          >
            Làm mới
          </Button>
          <Button type="primary" icon={<Plus size={16} />} disabled={loadingDetail !== null} onClick={() => setEditor({ values: defaults })}>
            Tạo chiến dịch
          </Button>
        </Space>
      </div>

      {loadError && <Alert type="error" showIcon title={loadError} />}

      <Card className="lucky-panel-card lucky-table-card">
        <Table
          rowKey="id"
          columns={columns}
          dataSource={items}
          loading={loading}
          scroll={{ x: 850 }}
          locale={{ emptyText: loadError ? "Không thể hiển thị dữ liệu." : "Chưa có chiến dịch nào." }}
        />
      </Card>

      <Modal
        title={
          <Space>
            <CalendarDays size={19} />
            {editor?.id ? "Chi tiết chiến dịch" : "Tạo chiến dịch Lộc Xuân"}
          </Space>
        }
        open={!!editor}
        onCancel={() => { if (!saving) setEditor(null); }}
        onOk={() => form.submit()}
        confirmLoading={saving}
        cancelButtonProps={{ disabled: saving }}
        okText={editor?.id ? "Lưu thay đổi" : "Tạo chiến dịch"}
        cancelText="Hủy"
        width={680}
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
          <Form.Item
            name="name"
            label="Tên chiến dịch"
            rules={[
              { required: true, message: "Vui lòng nhập tên chiến dịch." },
            ]}
          >
            <Input placeholder="Ví dụ: Lộc Xuân FaithEdu 2027" />
          </Form.Item>

          <Form.Item
            name="slug"
            label="Slug"
            rules={[{ required: true, message: "Vui lòng nhập slug." }]}
          >
            <Input placeholder="loc-xuan-faith-edu-2027" />
          </Form.Item>

          <Form.Item
            name="church_id"
            label="ID giáo xứ (tùy chọn)"
            rules={[{ type: "integer", min: 1, message: "Nhập ID giáo xứ hợp lệ." }]}
          >
            <InputNumber min={1} className="lucky-full-input" />
          </Form.Item>

          <Form.Item name="description" label="Mô tả">
            <TextArea rows={3} />
          </Form.Item>

          <div className="lucky-form-grid">
            <Form.Item
              name="start_at"
              label="Thời gian bắt đầu"
              rules={[{ required: true, message: "Chọn thời gian bắt đầu." }]}
            >
              <Input type="datetime-local" step={1} />
            </Form.Item>

            <Form.Item
              name="end_at"
              label="Thời gian kết thúc"
              dependencies={["start_at"]}
              rules={[
                { required: true, message: "Chọn thời gian kết thúc." },
                ({ getFieldValue }) => ({
                  validator(_, value) {
                    const start = getFieldValue("start_at");
                    return !value || !start || new Date(value) > new Date(start)
                      ? Promise.resolve()
                      : Promise.reject(new Error("Thời gian kết thúc phải sau thời gian bắt đầu."));
                  },
                }),
              ]}
            >
              <Input type="datetime-local" step={1} />
            </Form.Item>
          </div>

          <div className="lucky-form-grid">
            <Form.Item
              name="min_account_months"
              label="Tuổi tài khoản tối thiểu (tháng)"
              rules={[{ required: true }]}
            >
              <InputNumber min={0} className="lucky-full-input" />
            </Form.Item>

            <Form.Item name="max_participants" label="Số người tham gia tối đa">
              <InputNumber
                min={1}
                className="lucky-full-input"
                placeholder="Để trống = không giới hạn"
              />
            </Form.Item>
          </div>

          <Form.Item name="budget_limit" label="Ngân sách tối đa (VNĐ)">
            <InputNumber
              min={0}
              className="lucky-full-input"
              placeholder="Để trống nếu không giới hạn"
            />
          </Form.Item>

          <div className="lucky-form-grid lucky-switch-grid">
            <Form.Item name="show_popup" label="Hiển thị popup" valuePropName="checked">
              <Switch />
            </Form.Item>
            <Form.Item name="show_banner" label="Hiển thị banner" valuePropName="checked">
              <Switch />
            </Form.Item>
            {editor && !editor.id && (
              <Form.Item name="is_active" label="Kích hoạt ngay sau khi tạo" valuePropName="checked">
                <Switch />
              </Form.Item>
            )}
          </div>
        </Form>
      </Modal>
    </div>
  );
}
