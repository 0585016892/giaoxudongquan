import React from "react";
import { Card, Statistic } from "antd";

export default function StatCard({
  title,
  value = 0,
  prefix,
  valueColor = "var(--color-primary)",
  className = "",
}) {
  return (
    <Card className={`faith-stat-card ${className}`}>
      <Statistic title={title} value={value} prefix={prefix} styles={{ content: { color: valueColor } }} />
    </Card>
  );
}
