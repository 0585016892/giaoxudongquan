import React from "react";
import { Button } from "antd";
import { DesktopOutlined, ReloadOutlined } from "@ant-design/icons";
import parishLogo from "../assets/images/logoweb.png";
import "../styles/public-pages.css";

export default function MobileBlocked() {
  const handleGoHome = () => {
    window.location.href = "/";
  };

  const handleReload = () => {
    window.location.reload();
  };

  return (
    <main className="public-frame">
      <article className="public-card">
        <div className="public-brand">
          <img src={parishLogo} alt="" />
          <span>Giáo xứ Đồng Quan</span>
        </div>
        <h1 className="public-title">Cần màn hình rộng hơn</h1>
        <p className="public-description">
          Mở trang quản trị bằng máy tính hoặc máy tính bảng để sử dụng các bảng và công cụ tra cứu.
        </p>
        <div className="public-actions">
          <Button type="primary" icon={<DesktopOutlined />} onClick={handleGoHome}>
            Về trang chủ
          </Button>
          <Button icon={<ReloadOutlined />} onClick={handleReload}>
            Tải lại
          </Button>
        </div>
      </article>
    </main>
  );
}
