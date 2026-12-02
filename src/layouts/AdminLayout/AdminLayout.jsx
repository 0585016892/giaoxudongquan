import React, { useState, useCallback } from "react";
import { Layout } from "antd";
import { Outlet } from "react-router-dom";
import AdminSidebar from "./AdminSidebar";
import AdminHeader from "./AdminHeader";
import "./admin-layout.css";

const { Content } = Layout;

export default function AdminLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleOpenMobileMenu = useCallback(() => {
    setMobileOpen(true);
  }, []);

  const handleCloseMobileMenu = useCallback(() => {
    setMobileOpen(false);
  }, []);

  return (
    <Layout className="admin-layout">
      <a className="admin-skip-link" href="#main-content">
        Đến nội dung chính
      </a>
      <AdminSidebar
        collapsed={collapsed}
        mobileOpen={mobileOpen}
        onCloseMobileMenu={handleCloseMobileMenu}
      />
      <Layout className="admin-layout-main">
        <AdminHeader
          collapsed={collapsed}
          setCollapsed={setCollapsed}
          mobileOpen={mobileOpen}
          onOpenMobileMenu={handleOpenMobileMenu}
        />
        <Content id="main-content" tabIndex={-1} className="admin-layout-content">
          <div className="admin-layout-content-inner">
            <Outlet />
          </div>
        </Content>
      </Layout>
    </Layout>
  );
}
