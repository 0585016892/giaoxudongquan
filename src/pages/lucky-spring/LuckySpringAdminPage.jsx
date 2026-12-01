import React, { useCallback, useEffect, useState } from "react";
import {
  CalendarDays, CreditCard, Gift, History, LayoutDashboard, Package, RefreshCw,
} from "lucide-react";
import { Alert, App, Button, ConfigProvider } from "antd";
import luckyApi from "../../api/luckyApi";
import LuckyOverview from "./LuckyOverview";
import LuckyCampaigns from "./LuckyCampaigns";
import LuckyPrizes from "./LuckyPrizes";
import LuckyInventory from "./LuckyInventory";
import LuckyTransfers from "./LuckyTransfers";
import LuckyHistory from "./LuckyHistory";
import "./css/lucky-spring.css";

const NAV_ITEMS = [
  ["overview", "Tổng quan", LayoutDashboard],
  ["campaigns", "Chiến dịch", CalendarDays, LuckyCampaigns],
  ["prizes", "Phần thưởng", Gift, LuckyPrizes],
  ["inventory", "Kho thẻ cào", Package, LuckyInventory],
  ["transfers", "Duyệt lì xì", CreditCard, LuckyTransfers],
  ["history", "Lịch sử nhận lộc", History, LuckyHistory],
];

const theme = {
  token: {
    colorPrimary: "#8d2941",
    colorText: "#34252b",
    colorTextSecondary: "#6e5d63",
    colorBorder: "#e7d9da",
    borderRadius: 10,
    controlHeight: 38,
  },
  components: {
    Table: { headerBg: "#fbf4f3", headerColor: "#634450", rowHoverBg: "#fffaf7" },
  },
};

export default function LuckySpringAdminPage() {
  const [activeTab, setActiveTab] = useState("overview");
  const [overview, setOverview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadOverview = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await luckyApi.getOverview();
      if (!response?.success) {
        throw new Error(response?.message || "Không thể tải dữ liệu tổng quan.");
      }
      setOverview(response.data || null);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (activeTab === "overview") loadOverview();
  }, [activeTab, loadOverview]);

  const [, , , ActivePage] = NAV_ITEMS.find(([key]) => key === activeTab);

  return (
    <ConfigProvider theme={theme}>
      <App className="lucky-admin">
        <header className="lucky-hero">
          <div className="lucky-hero-content">
            <div className="lucky-brand"><Gift size={16} aria-hidden="true" /> FaithEdu</div>
            <h1>Lộc Xuân 2027</h1>
            <p>Quản trị chương trình nhận lộc và trao thưởng mùa xuân.</p>
          </div>
          <div className="lucky-hero-art" aria-hidden="true"><Gift strokeWidth={1} /></div>
        </header>

        <nav className="lucky-nav" aria-label="Quản trị Lộc Xuân">
          {NAV_ITEMS.map(([key, label, Icon]) => (
            <button
              key={key}
              type="button"
              className="lucky-nav-item"
              aria-current={activeTab === key ? "page" : undefined}
              onClick={() => setActiveTab(key)}
            >
              <Icon size={17} aria-hidden="true" />
              <span>{label}</span>
            </button>
          ))}
        </nav>

        <div className="lucky-content" key={activeTab}>
          {ActivePage ? <ActivePage /> : (
            <>
              {error && (
                <Alert
                  type="error"
                  showIcon
                  title="Không thể tải dữ liệu tổng quan"
                  description={error}
                  action={<Button size="small" onClick={loadOverview}>Thử lại</Button>}
                />
              )}
              <LuckyOverview
                data={overview}
                loading={loading}
                refreshButton={
                  <Button icon={<RefreshCw size={16} />} loading={loading} onClick={loadOverview}>
                    Làm mới
                  </Button>
                }
                onNavigate={setActiveTab}
              />
            </>
          )}
        </div>
      </App>
    </ConfigProvider>
  );
}
