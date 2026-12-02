import React from "react";
import { ReloadOutlined, PlusOutlined } from "@ant-design/icons";
import AppButton from "./AppButton";

export default function PageHeroHeader({
  badge,
  badgeIcon,
  title,
  description,
  showRefresh = true,
  onRefresh,
  refreshLoading = false,
  refreshText = "Làm mới",
  showAction = true,
  actionText = "Thêm mới",
  actionIcon = <PlusOutlined />,
  onAction,
  actionLoading = false,
  extra,
  className = "",
}) {
  return (
    <header className={`page-hero-header ${className}`}>
      <div className="page-hero-header-content">
        {badge && (
          <div className="page-hero-badge">
            {badgeIcon}
            {badge}
          </div>
        )}
        <h1 className="page-hero-title">{title}</h1>
        {description && <p className="page-hero-description">{description}</p>}
      </div>

      <div className="page-hero-actions">
        {extra}
        {showRefresh && onRefresh && (
          <AppButton
            type="default"
            icon={<ReloadOutlined />}
            onClick={onRefresh}
            loading={refreshLoading}
            className="page-hero-refresh-btn"
          >
            {refreshText}
          </AppButton>
        )}
        {showAction && onAction && (
          <AppButton
            type="primary"
            icon={actionIcon}
            onClick={onAction}
            loading={actionLoading}
            className="page-hero-action-btn"
          >
            {actionText}
          </AppButton>
        )}
      </div>
    </header>
  );
}
