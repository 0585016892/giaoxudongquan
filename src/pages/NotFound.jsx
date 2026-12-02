import React from "react";
import { Button } from "antd";
import { CalendarOutlined, ReadOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import parishLogo from "../assets/images/logoweb.png";
import "../styles/public-pages.css";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <main className="public-frame">
      <article className="public-card not-found-card">
        <div className="public-brand">
          <img src={parishLogo} alt="" />
          <span>Giáo xứ Đồng Quan</span>
        </div>
        <div className="not-found-code" aria-hidden="true">404</div>
        <h1 className="public-title">Không tìm thấy trang</h1>
        <p className="public-description">Đường dẫn này đã thay đổi hoặc không còn khả dụng.</p>
        <div className="public-actions">
          <Button type="primary" onClick={() => navigate("/")}>Về trang đăng nhập</Button>
          <Button onClick={() => navigate(-1)}>Quay lại</Button>
        </div>
        <nav className="not-found-links" aria-label="Lối tắt">
          <Button type="link" icon={<CalendarOutlined />} onClick={() => navigate("/lich-phung-vu")}>
            Lịch phụng vụ
          </Button>
          <Button type="link" icon={<ReadOutlined />} onClick={() => navigate("/news")}>
            Bản tin mục vụ
          </Button>
        </nav>
      </article>
    </main>
  );
}
