import React from "react";
import { Alert, Button, Card, Table, Tag } from "antd";
import { RefreshCw } from "lucide-react";
import luckyApi from "../../api/luckyApi";
import { formatLuckyDate, formatLuckyMoney, readLuckyList } from "./luckyAdminData";
import useLuckyList from "./useLuckyList";

const fetchHistory = async () => readLuckyList(await luckyApi.getHistory(), "history", "rewards", "claims");

const statuses = {
  pending: ["warning", "Đang chờ"],
  claimed: ["success", "Đã nhận"],
  approved: ["processing", "Đã duyệt"],
  rejected: ["error", "Từ chối"],
  paid: ["success", "Đã chuyển tiền"],
};

const columns = [
  {
    title: "Người nhận",
    key: "user",
    render: (_, row) =>
      row.user_name ?? row.full_name ?? row.username ?? row.user?.name ?? row.user?.username ??
      (row.user_id == null ? "—" : `Tài khoản #${row.user_id}`),
  },
  {
    title: "Chiến dịch",
    key: "campaign",
    render: (_, row) => row.campaign_name ?? row.campaign?.name ?? row.campaign_id ?? "—",
  },
  {
    title: "Giải thưởng",
    key: "prize",
    render: (_, row) => row.prize_name ?? row.reward_name ?? row.prize?.name ?? row.prize_id ?? "—",
  },
  {
    title: "Giá trị",
    key: "amount",
    render: (_, row) => formatLuckyMoney(row.value_amount ?? row.amount ?? row.prize?.value_amount),
  },
  {
    title: "Trạng thái",
    dataIndex: "status",
    render: (value) => {
      if (!value) return "—";
      const [color, label] = statuses[value] ?? ["default", value];
      return <Tag color={color}>{label}</Tag>;
    },
  },
  {
    title: "Thời gian nhận",
    key: "date",
    render: (_, row) => formatLuckyDate(row.claimed_at ?? row.received_at ?? row.created_at),
  },
];

export default function LuckyHistory() {
  const { items, loading, error, reload } = useLuckyList(fetchHistory, "Không tải được lịch sử nhận lộc.");

  return (
    <div className="lucky-page-content">
      <div className="lucky-section-heading">
        <div>
          <h2>Lịch sử nhận lộc</h2>
          <p>Tra cứu người nhận, phần thưởng và thời gian trao lộc.</p>
        </div>
        <Button icon={<RefreshCw size={15} />} loading={loading} onClick={reload}>Làm mới</Button>
      </div>

      {error && <Alert type="error" showIcon title={error} />}
      <Card className="lucky-panel-card lucky-table-card">
        <Table
          rowKey={(row) => row.id ?? row.reward_id ?? `${row.user_id}:${row.prize_id}:${row.claimed_at ?? row.created_at}`}
          columns={columns}
          dataSource={items}
          loading={loading}
          scroll={{ x: 780 }}
          locale={{ emptyText: error ? "Không thể hiển thị dữ liệu." : "Chưa có lượt nhận lộc." }}
        />
      </Card>
    </div>
  );
}
