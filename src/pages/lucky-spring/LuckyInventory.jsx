import React, { useState } from "react";
import { Alert, App, Button, Card, Form, Input, Select, Table, Tag } from "antd";
import { RefreshCw, Upload } from "lucide-react";
import luckyApi from "../../api/luckyApi";

import { formatLuckyDate, readLuckyList } from "./luckyAdminData";
import loadLuckyPrizes from "./loadLuckyPrizes";
import useLuckyList from "./useLuckyList";

const fetchInventory = async () => readLuckyList(await luckyApi.getInventory(), "inventory", "cards");

const cardStatus = {
  available: ["success", "Có sẵn"],
  assigned: ["processing", "Đã cấp"],
  reserved: ["warning", "Đã giữ chỗ"],
  used: ["default", "Đã sử dụng"],
  claimed: ["processing", "Đã nhận"],
};

const columns = [
  { title: "Serial", dataIndex: "serial_number", render: (value) => value || "—" },
  {
    title: "Giải thưởng",
    key: "prize",
    render: (_, row) => row.prize_name ?? row.prize?.name ?? row.prize_id ?? "—",
  },
  {
    title: "Trạng thái",
    dataIndex: "status",
    render: (value) => {
      if (!value) return "—";
      const [color, label] = cardStatus[value] ?? ["default", value];
      return <Tag color={color}>{label}</Tag>;
    },
  },
  { title: "Ngày nhập", dataIndex: "created_at", render: formatLuckyDate },
];

const example = "SERIAL001|12345678901234";
const getLines = (value = "") => value.split(/\r?\n/);

function parseCards(value) {
  const cards = [];

  getLines(value).forEach((line, index) => {
    if (!line.trim()) return;
    const fields = line.split("|").map((field) => field.trim());
    if (fields.length !== 2 || !fields[0] || !fields[1]) {
      throw new Error(`Dòng ${index + 1} phải có đủ serial và mã thẻ, phân cách bằng dấu |.`);
    }
    cards.push({ serial_number: fields[0], card_code: fields[1] });
  });

  if (!cards.length) throw new Error("Vui lòng nhập ít nhất một mã thẻ.");
  return cards;
}

export default function LuckyInventory() {
  const { message } = App.useApp();
  const [form] = Form.useForm();
  const { items, loading, error, reload } = useLuckyList(fetchInventory, "Không tải được kho thẻ cào.");
  const {
    items: prizes,
    loading: loadingPrizes,
    error: prizeError,
    reload: reloadPrizes,
  } = useLuckyList(loadLuckyPrizes, "Không tải được danh sách giải thưởng thẻ cào.");
  const prizeOptions = prizes
    .filter((prize) => prize?.prize_type === "scratch" && Number.isInteger(Number(prize.id)) && Number(prize.id) > 0)
    .map(({ id, name, campaign_name, campaign }) => {
      const campaignName = campaign_name ?? campaign?.name;
      return {
        value: Number(id),
        label: [name || `Giải thưởng #${id}`, campaignName].filter(Boolean).join(" · "),
      };
    });
  const [saving, setSaving] = useState(false);
  const cardsText = Form.useWatch("cards", form);
  const count = getLines(cardsText).filter((line) => line.trim()).length;

  const handleImport = async (values) => {
    setSaving(true);
    try {
      if (prizeError || loadingPrizes || !prizeOptions.some(({ value }) => value === values.prize_id)) {
        throw new Error("Vui lòng chọn giải thưởng thẻ cào hợp lệ.");
      }
      const cards = parseCards(values.cards);
      const response = await luckyApi.importInventory({ prize_id: values.prize_id, cards });
      if (response?.success === false) throw new Error(response.message);
      message.success(`Đã gửi ${cards.length} mã thẻ lên hệ thống.`);
      form.resetFields();
      reload();
    } catch (error) {
      message.error(error.response?.data?.message || error.message || "Không thể nhập kho mã thẻ.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="lucky-page-content">
      <div className="lucky-section-heading">
        <div>
          <h2>Kho thẻ cào</h2>
          <p>Nhập mã thẻ để hệ thống phân phối khi người dùng trúng thưởng.</p>
        </div>
        <Button icon={<RefreshCw size={15} />} loading={loading} onClick={reload}>Làm mới</Button>
      </div>

      {error && <Alert type="error" showIcon title={error} />}
      <Card className="lucky-panel-card lucky-table-card" title="Danh sách thẻ trong kho">
        <Table
          rowKey={(row) => row.id ?? `${row.prize_id}:${row.serial_number}`}
          columns={columns}
          dataSource={items}
          loading={loading}
          scroll={{ x: 610 }}
          locale={{ emptyText: error ? "Không thể hiển thị dữ liệu." : "Kho chưa có thẻ cào." }}
        />
      </Card>

      <div className="lucky-inventory-layout">
        <Card className="lucky-panel-card" title="Nhập mã thẻ vào kho">
          {prizeError && (
            <Alert
              type="error"
              showIcon
              title={prizeError}
              action={<Button size="small" onClick={reloadPrizes}>Thử lại</Button>}
              style={{ marginBottom: 16 }}
            />
          )}
          <Form form={form} layout="vertical" onFinish={handleImport} disabled={saving}>
            <Form.Item
              name="prize_id"
              label="Giải thưởng thẻ cào"
              rules={[{ required: true, message: "Vui lòng chọn giải thưởng thẻ cào." }]}
            >
              <Select
                options={prizeOptions}
                showSearch={{ optionFilterProp: "label" }}
                placeholder="Chọn tên giải thưởng"
                loading={loadingPrizes}
                disabled={saving || loadingPrizes || !!prizeError}
                notFoundContent={prizeOptions.length ? "Không tìm thấy giải thưởng phù hợp." : "Chưa có giải thưởng thẻ cào."}
              />
            </Form.Item>
            <Form.Item
              name="cards"
              label="Danh sách mã thẻ"
              rules={[{
                required: true,
                validator: async (_, value) => { parseCards(value); },
              }]}
              validateTrigger="onBlur"
            >
              <Input.TextArea
                rows={8}
                placeholder={example}
                className="lucky-inventory-input"
                spellCheck={false}
                autoComplete="off"
              />
            </Form.Item>
            <div className="lucky-inventory-preview">
              <span aria-live="polite"><strong>{count}</strong> mã thẻ trong danh sách</span>
              <Button
                type="primary"
                htmlType="submit"
                icon={<Upload size={16} />}
                loading={saving}
                disabled={loadingPrizes || !!prizeError || prizeOptions.length === 0}
              >
                Nhập kho
              </Button>
            </div>
          </Form>
        </Card>

        <Card className="lucky-panel-card" title="Định dạng nhập">
          <p>Mỗi dòng chứa một mã thẻ. Đặt serial trước, theo sau là dấu <code>|</code> và mã thẻ.</p>
          <pre>{example}</pre>
        </Card>
      </div>
    </div>
  );
}
