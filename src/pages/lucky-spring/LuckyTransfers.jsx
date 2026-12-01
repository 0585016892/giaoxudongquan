import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  Button,
  Card,
  Input,
  Modal,
  Popconfirm,
  Select,
  Table,
  Tag,
  App,
  Alert,
} from "antd";
import { Check, X, RefreshCw, Eye } from "lucide-react";
import luckyApi from "../../api/luckyApi";

const { TextArea } = Input;

const getRows = (response) => {
  const data = response?.data ?? response;
  if (Array.isArray(data)) return data;
  return data?.items || data?.transfers || [];
};

const statusMap = {
  pending: { color: "warning", label: "Chờ duyệt" },
  approved: { color: "processing", label: "Đã duyệt" },
  rejected: { color: "error", label: "Từ chối" },
  paid: { color: "success", label: "Đã chuyển tiền" },
};

const reviewActions = {
  pending: ["approved", "rejected"],
  approved: ["paid"],
};

const reviewMessages = {
  approved: "Đã duyệt yêu cầu chuyển khoản.",
  rejected: "Đã từ chối yêu cầu chuyển khoản.",
  paid: "Đã ghi nhận chuyển tiền.",
};

export default function LuckyTransfers() {
  const { message } = App.useApp();
  const latestRequest = useRef(0);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [status, setStatus] = useState("");
  const [selected, setSelected] = useState(null);
  const [note, setNote] = useState("");
  const [reviewing, setReviewing] = useState(false);

  const loadData = useCallback(async () => {
    const request = ++latestRequest.current;
    setLoading(true);
    setLoadError("");
    try {
      const response = await luckyApi.getTransfers(status ? { status } : {});
      console.log("LuckyTransfers.loadData response", response);
      if (request !== latestRequest.current) return;
      if (response?.success === false) throw new Error(response.message);
      setItems(getRows(response));
    } catch (error) {
      if (request !== latestRequest.current) return;
      setLoadError(
        error.response?.data?.message ||
          error.message ||
          "Không tải được yêu cầu chuyển khoản.",
      );
    } finally {
      if (request === latestRequest.current) setLoading(false);
    }
  }, [status]);

  useEffect(() => {
    loadData();
    return () => {
      latestRequest.current += 1;
    };
  }, [loadData]);

  const handleReview = async (nextStatus) => {
    if (reviewing || !reviewActions[selected?.status]?.includes(nextStatus))
      return;

    setReviewing(true);
    try {
      const response = await luckyApi.reviewTransfer(selected.id, {
        status: nextStatus,
        admin_note: note,
      });
      if (response?.success === false) throw new Error(response.message);

      message.success(reviewMessages[nextStatus]);

      setSelected(null);
      setNote("");
      loadData();
    } catch (error) {
      message.error(
        error.response?.data?.message ||
          error.message ||
          "Không thể cập nhật yêu cầu.",
      );
    } finally {
      setReviewing(false);
    }
  };

  const columns = [
    {
      title: "Người nhận",
      key: "user",
      render: (_, record) => (
        <div>
          <strong>
            {record.user_name ||
              record.username ||
              `Tài khoản #${record.user_id}`}
          </strong>
          <div className="lucky-table-subtext">ID: {record.user_id}</div>
        </div>
      ),
    },
    {
      title: "Ngân hàng",
      dataIndex: "bank_name",
      key: "bank_name",
    },
    {
      title: "Chủ tài khoản",
      dataIndex: "bank_account_name",
      key: "bank_account_name",
    },
    {
      title: "Số tiền",
      dataIndex: "amount",
      key: "amount",
      render: (value) => (
        <strong>{Number(value || 0).toLocaleString("vi-VN")} đ</strong>
      ),
    },
    {
      title: "Trạng thái",
      dataIndex: "status",
      key: "status",
      render: (value) => {
        const item = statusMap[value] || {
          color: "default",
          label: value || "Không rõ",
        };
        return <Tag color={item.color}>{item.label}</Tag>;
      },
    },
    {
      title: "Ngày gửi",
      dataIndex: "created_at",
      key: "created_at",
      render: (value) => value || "—",
    },
    {
      title: "Thao tác",
      key: "action",
      fixed: "right",
      render: (_, record) => (
        <Button
          icon={<Eye size={15} />}
          onClick={() => {
            setSelected(record);
            setNote(record.admin_note || "");
          }}
        >
          Chi tiết
        </Button>
      ),
    },
  ];

  return (
    <div className="lucky-page-content">
      <div className="lucky-section-heading">
        <div>
          <h2>Duyệt chuyển khoản</h2>
          <p>Kiểm tra thông tin và xử lý yêu cầu nhận thưởng bằng tiền.</p>
        </div>

        <Button
          icon={<RefreshCw size={15} />}
          onClick={loadData}
          loading={loading}
        >
          Làm mới
        </Button>
      </div>

      {loadError && <Alert type="error" showIcon title={loadError} />}

      <Card className="lucky-panel-card lucky-table-card">
        <div className="lucky-toolbar">
          <label htmlFor="lucky-transfer-status">Trạng thái</label>
          <Select
            id="lucky-transfer-status"
            value={status}
            onChange={setStatus}
            options={[
              { value: "", label: "Tất cả trạng thái" },
              { value: "pending", label: "Chờ duyệt" },
              { value: "approved", label: "Đã duyệt" },
              { value: "rejected", label: "Từ chối" },
              { value: "paid", label: "Đã chuyển tiền" },
            ]}
          />
        </div>

        <Table
          rowKey="id"
          columns={columns}
          dataSource={items}
          loading={loading}
          scroll={{ x: 1000 }}
          locale={{
            emptyText: loadError
              ? "Không thể hiển thị dữ liệu."
              : "Không có yêu cầu chuyển khoản.",
          }}
        />
      </Card>

      <Modal
        title="Chi tiết yêu cầu chuyển khoản"
        open={!!selected}
        closable={!reviewing}
        keyboard={!reviewing}
        mask={{ closable: !reviewing }}
        onCancel={() => {
          if (reviewing) return;
          setSelected(null);
          setNote("");
        }}
        footer={null}
        width={580}
        destroyOnHidden
      >
        {selected && (
          <>
            <dl className="lucky-transfer-detail">
              <div>
                <dt>Người nhận</dt>
                <dd>
                  {selected.user_name || `Tài khoản #${selected.user_id}`}
                </dd>
              </div>
              <div>
                <dt>Ngân hàng</dt>
                <dd>{selected.bank_name}</dd>
              </div>
              <div>
                <dt>Chủ tài khoản</dt>
                <dd>{selected.bank_account_name}</dd>
              </div>
              <div>
                <dt>Số tiền</dt>
                <dd>
                  {Number(selected.amount || 0).toLocaleString("vi-VN")} đ
                </dd>
              </div>
              <div>
                <dt>Số tài khoản</dt>
                <dd>{selected.account_number || "Thông tin được bảo vệ"}</dd>
              </div>
              <div>
                <dt>Trạng thái</dt>
                <dd>
                  <Tag color={statusMap[selected.status]?.color || "default"}>
                    {statusMap[selected.status]?.label || selected.status}
                  </Tag>
                </dd>
              </div>
            </dl>

            <label htmlFor="lucky-transfer-note">Ghi chú quản trị</label>
            <TextArea
              id="lucky-transfer-note"
              readOnly={!reviewActions[selected.status] || reviewing}
              rows={3}
              value={note}
              onChange={(event) => setNote(event.target.value)}
              placeholder="Nhập ghi chú nếu cần..."
              style={{ marginTop: 8 }}
            />

            {selected.status === "pending" && (
              <div className="lucky-modal-actions">
                <Button
                  danger
                  icon={<X size={15} />}
                  loading={reviewing}
                  onClick={() => handleReview("rejected")}
                >
                  Từ chối
                </Button>
                <Button
                  type="primary"
                  icon={<Check size={15} />}
                  loading={reviewing}
                  onClick={() => handleReview("approved")}
                >
                  Duyệt yêu cầu
                </Button>
              </div>
            )}
            {selected.status === "approved" && (
              <div className="lucky-modal-actions">
                <Popconfirm
                  title="Xác nhận đã chuyển tiền?"
                  description="Chỉ xác nhận sau khi giao dịch đã hoàn tất tại ngân hàng."
                  okText="Xác nhận"
                  cancelText="Hủy"
                  onConfirm={() => handleReview("paid")}
                  disabled={reviewing}
                >
                  <Button
                    type="primary"
                    icon={<Check size={15} />}
                    loading={reviewing}
                  >
                    Xác nhận đã chuyển tiền
                  </Button>
                </Popconfirm>
              </div>
            )}
          </>
        )}
      </Modal>
    </div>
  );
}
