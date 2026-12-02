import React from "react";
import { Progress, Typography, Space, Tag, Card } from "antd";
import { RobotOutlined } from "@ant-design/icons";
import { useRag } from "../context/RagContext";

const { Text } = Typography;

const primaryNavy = "var(--color-primary)";
const accentGold = "var(--color-warning-ink)";

export default function GlobalRagOverlay() {
  const { loading, statusText, percent, currentStep } = useRag();

  if (!loading) return null;

  return (
    <div className="global-rag-floating-overlay" role="status">
      <Card className="rag-overlay-card">
        <Space
          align="center"
          style={{
            width: "100%",
            justifyContent: "space-between",
            marginBottom: 6,
          }}
        >
          <Space>
            <RobotOutlined style={{ color: accentGold, fontSize: 18 }} />
            <Text strong style={{ color: primaryNavy, fontSize: 13 }}>
              Tiến trình huấn luyện trợ lý AI
            </Text>
          </Space>

          <Tag
            color={currentStep === "sync" ? "blue" : "gold"}
            style={{ fontWeight: 700, borderRadius: 8, margin: 0 }}
          >
            {currentStep === "sync"
              ? "1. ĐỒNG BỘ DỮ LIỆU"
              : "2. VECTOR EMBEDDING"}
          </Tag>
        </Space>

        <Progress
          percent={percent}
          status="active"
          strokeColor={{
            "0%": primaryNavy,
            "100%": accentGold,
          }}
          size="small"
        />

        <div
          style={{
            marginTop: 4,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Text type="secondary" style={{ fontSize: 12 }} ellipsis>
            {statusText || "Đang xử lý..."}
          </Text>
          <Text strong style={{ fontSize: 12, color: accentGold }}>
            {percent}%
          </Text>
        </div>
      </Card>

      <style
        dangerouslySetInnerHTML={{
          __html: `
        .global-rag-floating-overlay {
          position: fixed;
          bottom: max(12px, env(safe-area-inset-bottom));
          right: max(12px, env(safe-area-inset-right));
          z-index: 9999;
          width: min(380px, calc(100vw - 24px));
        }

        .rag-overlay-card {
          border-radius: 16px !important;
          background: #ffffff !important;
          border: 1px solid var(--color-border) !important;
          box-shadow: var(--shadow-md) !important;
          padding: 12px 16px !important;
        }

      `,
        }}
      />
    </div>
  );
}
