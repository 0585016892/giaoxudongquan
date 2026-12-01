import React from "react";
import { Button, Card, Skeleton } from "antd";
import { ArrowRight, CalendarDays, CreditCard, Gift, Users, Wallet } from "lucide-react";

const number = new Intl.NumberFormat("vi-VN");

export default function LuckyOverview({ data, loading, refreshButton, onNavigate }) {
  const overview = data || {};
  const statistics = [
    ["Tổng lượt nhận lộc", overview.total_claims ?? overview.total_rewards, Gift, "rose"],
    ["Người tham gia", overview.total_participants ?? overview.total_users, Users, "green"],
    ["Tổng giá trị giải thưởng", overview.total_value ?? overview.total_prize_value, Wallet, "gold"],
    ["Yêu cầu chờ duyệt", overview.pending_transfers ?? overview.pending_transfer, CreditCard, "blue"],
  ];

  return (
    <div className="lucky-page-content">
      <div className="lucky-section-heading">
        <div>
          <h2>Tổng quan</h2>
          <p>Theo dõi lượt nhận lộc, người tham gia và tình hình trao thưởng.</p>
        </div>
        {refreshButton}
      </div>

      <div className="lucky-stat-grid" aria-busy={loading}>
        {statistics.map(([label, value, Icon, color]) => (
          <Card key={label} className="lucky-stat-card">
            <div className={`lucky-stat-icon lucky-tone-${color}`}><Icon size={21} /></div>
            <div className="lucky-stat-label">{label}</div>
            {loading && !data ? <Skeleton.Input active size="small" /> : (
              <div className="lucky-stat-value">
                {data ? number.format(Number(value ?? 0)) : "—"}
                {data && color === "gold" && <small> ₫</small>}
              </div>
            )}
          </Card>
        ))}
      </div>

      <Card className="lucky-panel-card lucky-campaign-summary">
        <div className="lucky-feature-icon"><CalendarDays size={23} /></div>
        <div className="lucky-summary-copy">
          <h3>Thông tin chiến dịch</h3>
          {loading && !data ? <Skeleton active title={false} paragraph={{ rows: 1 }} /> : (
            <>
              {overview.campaign && <strong>{overview.campaign.name}</strong>}
              <p>{overview.campaign?.description || (overview.campaign ? "Chưa có mô tả." : "Chưa có thông tin chiến dịch trong tổng quan.")}</p>
            </>
          )}
        </div>
        <Button onClick={() => onNavigate("campaigns")} icon={<ArrowRight size={16} />} iconPlacement="end">
          Xem chiến dịch
        </Button>
      </Card>
    </div>
  );
}
