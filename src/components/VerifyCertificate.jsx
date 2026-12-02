import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Button, Spin } from "antd";
import { HomeOutlined, SafetyCertificateOutlined } from "@ant-design/icons";
import dayjs from "dayjs";
import parishLogo from "../assets/images/logoweb.png";
import "../styles/public-pages.css";

const VerifyCertificate = () => {
  const [searchParams] = useSearchParams();
  const certCode = searchParams.get("code") || "CC-2026-8892";
  const certType = searchParams.get("type") || "marriage";
  const studentName = searchParams.get("student") || "Nguyễn Văn A";

  const [loading, setLoading] = useState(true);

  // Map tiêu đề loại chứng chỉ
  const getCertTypeName = (type) => {
    switch (type) {
      case "baptism":
        return "Chứng Nhận Bí Tích Rửa Tội";
      case "confirmation":
        return "Chứng Nhận Bí Tích Thêm Sức";
      case "marriage":
      default:
        return "Chứng Chỉ Giáo Lý Hôn Nhân & Dự Tòng";
    }
  };

  useEffect(() => {
    // Giả lập tra cứu dữ liệu từ Server Backend
    const timer = setTimeout(() => {
      setLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="public-frame">
      <article className="public-card certificate-lookup">
        <div className="public-brand">
          <img src={parishLogo} alt="" />
          <span>Giáo xứ Đồng Quan</span>
        </div>
        <h1 className="public-title">Tra cứu chứng chỉ</h1>

        {loading ? (
          <div className="certificate-lookup-loading" role="status">
            <Spin size="large" />
            <span>Đang tải thông tin chứng chỉ…</span>
          </div>
        ) : (
          <>
            <div className="certificate-lookup-heading">
              <SafetyCertificateOutlined />
              <div>
                <h2>{getCertTypeName(certType)}</h2>
                <p>Thông tin được hiển thị từ liên kết tra cứu.</p>
              </div>
            </div>
            <dl className="certificate-lookup-details">
              <div><dt>Mã văn bằng</dt><dd className="certificate-lookup-code">{certCode}</dd></div>
              <div><dt>Người thụ nhận</dt><dd>{studentName}</dd></div>
              <div><dt>Đơn vị cấp</dt><dd>Giáo xứ Đồng Quan · Giáo phận Thái Bình</dd></div>
              <div><dt>Đại diện ký</dt><dd>Lm. Jos Vũ Văn Chiều (Linh mục Quản xứ)</dd></div>
              <div><dt>Thời gian tra cứu</dt><dd>{dayjs().format("HH:mm:ss — DD/MM/YYYY")}</dd></div>
            </dl>
            <div className="public-actions">
              <Button type="primary" icon={<HomeOutlined />} href="https://giaoxudongquan.site">
                Về trang chủ giáo xứ
              </Button>
            </div>
          </>
        )}
      </article>
    </main>
  );
};

export default VerifyCertificate;
