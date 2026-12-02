import React, { useMemo, useState, useEffect, useCallback } from "react";
import {
  Layout,
  Menu,
  ConfigProvider,
  Drawer,
  Grid,
} from "antd";

import {
  DashboardOutlined,
  CalendarOutlined,
  ReadOutlined,
  BarChartOutlined,
  UserOutlined,
  FileImageOutlined,
  HistoryOutlined,
  SettingOutlined,
  HomeOutlined,
  BookOutlined,
  GoldOutlined,
  DollarOutlined,
  TeamOutlined,
  RobotOutlined,
  MessageOutlined,
  FolderOpenOutlined,
  GlobalOutlined,
} from "@ant-design/icons";

import { useNavigate, useLocation } from "react-router-dom";
import { useUser } from "../../context/UserContext";
import parishLogo from "../../assets/images/logoweb.png";

const { Sider } = Layout;
const { useBreakpoint } = Grid;

const sidebarTheme = {
  components: {
    Menu: {
      darkItemBg: "#102A43",
      darkSubMenuItemBg: "#102A43",
      darkPopupBg: "#173B5E",
      darkItemColor: "#E2E8F0",
      darkGroupTitleColor: "#A9BDD0",
      darkItemHoverBg: "#204362",
      darkItemSelectedBg: "#285579",
      darkItemSelectedColor: "#FFFFFF",
      itemHeight: 44,
      subMenuItemBorderRadius: 8,
    },
  },
};

export default function AdminSidebar({
  collapsed = false,
  mobileOpen = false,
  onCloseMobileMenu,
}) {
  const navigate = useNavigate();
  const location = useLocation();
  const screens = useBreakpoint();

  const { user } = useUser();

  const userRole = user?.role || "editor";
  const isMobile = !screens.xl;

  const closeMobileMenu = useCallback(() => {
    onCloseMobileMenu?.();
  }, [onCloseMobileMenu]);

  // CLOSE DRAWER WHEN SWITCHING TO DESKTOP
  useEffect(() => {
    if (!isMobile && mobileOpen) {
      closeMobileMenu();
    }
  }, [isMobile, mobileOpen, closeMobileMenu]);

  // GROUP LABEL
  const renderGroupLabel = useCallback(
    (text) => (
      <div
        className={`sidebar-group-label ${
          collapsed && !isMobile ? "collapsed" : ""
        }`}
      >
        {text}
      </div>
    ),
    [collapsed, isMobile],
  );

  // MENU ITEMS
  const menuItems = useMemo(
    () => [
      {
        key: "group-overview",
        label: renderGroupLabel("Tổng quan"),
        type: "group",
        children: [
          {
            key: "/giao-xu",
            icon: <DashboardOutlined />,
            label: "Bảng điều khiển",
          },
        ],
      },

      {
        key: "group-parish",
        label: renderGroupLabel("Quản lý Website & Giáo xứ"),
        type: "group",
        children: [
          {
            key: "giao-xu-giao-dan",
            icon: <TeamOutlined />,
            label: "Giáo xứ & Giáo dân",
            children: [
              {
                key: "/quan-ly",
                label: "Thông tin Giáo xứ",
              },
              {
                key: "/diocese-management",
                label: "Thông tin Giáo phận & giáo hạt Việt Nam",
              },
              {
                key: "/announcements",
                label: "Thông báo Mục vụ",
              },
              {
                key: "/parishioners",
                label: "Danh sách Giáo dân",
              },
              {
                key: "/doan-the",
                label: "Hội đoàn & Giáo lý viên",
              },
            ],
          },

          {
            key: "finance",
            icon: <DollarOutlined />,
            label: "Tài chính & Quyên góp",
            children: [
              {
                key: "/donations",
                label: "Quyên góp & Thu chi",
              },
              {
                key: "/finance-reports",
                label: "Báo cáo tài chính",
              },
            ],
          },
        ],
      },

      {
        key: "group-catechism",
        label: renderGroupLabel("Giáo lý & Bí tích, Phụng vụ"),
        type: "group",
        children: [
          {
            key: "giao-ly-khao-kinh",
            icon: <BookOutlined />,
            label: "Giáo lý & Khảo kinh",
            children: [
              {
                key: "/lessons",
                label: "Ngân hàng bài học & câu hỏi",
              },
              {
                key: "/catechism-programs",
                label: "Danh mục chương trình Giáo lý",
              },
              {
                key: "/marriage-students",
                label: "Danh sách học viên",
              },
              {
                key: "/exam-prayer",
                label: "Kết quả khảo kinh & thi",
              },
              {
                key: "/certificates",
                label: "Chứng nhận cấp bằng",
              },
            ],
          },

          {
            key: "phung-vu",
            icon: <CalendarOutlined />,
            label: "Phụng vụ & Bài đọc",
            children: [
              {
                key: "/lich-phung-vu",
                label: "Lịch phụng vụ & Lễ",
              },
              {
                key: "/readings",
                label: "Bài đọc & Tin Mừng",
              },
              {
                key: "/dailyverse",
                label: "Lời Chúa",
              },
              {
                key: "/servers",
                label: "Tác viên & Phân công",
              },
            ],
          },

          {
            key: "/sacraments",
            icon: <GoldOutlined />,
            label: "Quản lý Bí tích",
          },
        ],
      },

      {
        key: "group-website",
        label: renderGroupLabel("Nội dung Website"),
        type: "group",
        children: [
          {
            key: "/slides",
            icon: <FileImageOutlined />,
            label: "Banner & Slide",
          },
          {
            key: "/news",
            icon: <ReadOutlined />,
            label: "Tin tức & Bài viết",
          },
          {
            key: "/feedbacks",
            icon: <MessageOutlined />,
            label: "Góp ý & Ý kiến",
          },
          {
            key: "library-docs",
            icon: <FolderOpenOutlined />,
            label: "Thư viện & Tài liệu",
            children: [
              {
                key: "/documents",
                label: "Kho Tài liệu & Biểu mẫu",
              },
              {
                key: "/prayers",
                label: "Kho Kinh nguyện",
              },
              {
                key: "/gallery",
                label: "Thư viện Ảnh",
              },
              {
                key: "/media-library",
                label: "Audio & Video",
              },
            ],
          },
        ],
      },

      ...(userRole === "admin"
        ? [
            {
              key: "group-system",
              label: renderGroupLabel("Hệ thống"),
              type: "group",
              children: [
                {
                  key: "/admins",
                  icon: <UserOutlined />,
                  label: "Quản trị viên",
                },
                {
                  key: "/admin-license",
                  icon: <UserOutlined />,
                  label: "Đăng kí gói FaithEdu",
                },
                {
                  key: "/lucky-spring",
                  icon: <UserOutlined />,
                  label: "Chiến dịch Lộc Xuân",
                },
                {
                  key: "/reports",
                  icon: <BarChartOutlined />,
                  label: "Báo cáo & Thống kê",
                },
                {
                  key: "/reports-faithedu",
                  icon: <BarChartOutlined />,
                  label: "Báo cáo FaithEdu",
                },
                {
                  key: "/activity-logs",
                  icon: <HistoryOutlined />,
                  label: "Nhật ký hệ thống",
                },
                {
                  key: "/statistics",
                  icon: <HistoryOutlined />,
                  label: "Nhật ký truy cập",
                },
                {
                  key: "/settings",
                  icon: <SettingOutlined />,
                  label: "Cấu hình hệ thống",
                },
                {
                  key: "/cors",
                  icon: <GlobalOutlined />,
                  label: "Quản lý CORS",
                },
                {
                  key: "/rag",
                  icon: <RobotOutlined />,
                  label: "Huấn luyện AI (RAG)",
                },
              ],
            },
          ]
        : []),

      {
        type: "divider",
      },

      {
        key: "go-home",
        icon: <HomeOutlined />,
        label: "Xem trang chủ",
        className: "go-home-menu-item",
      },
    ],
    [userRole, renderGroupLabel],
  );

  // FIND OPEN PARENT MENUS
  const getOpenKeys = useCallback((items, pathname) => {
    const result = [];

    const findParent = (list) => {
      list?.forEach((item) => {
        if (!item.children?.length) return;

        const hasActiveChild = item.children.some((child) => {
          return (
            child.key === pathname ||
            child.children?.some((sub) => sub.key === pathname)
          );
        });

        if (hasActiveChild) {
          result.push(item.key);
        }

        findParent(item.children);
      });
    };

    findParent(items);

    return result;
  }, []);

  const [openKeys, setOpenKeys] = useState([]);

  useEffect(() => {
    setOpenKeys(getOpenKeys(menuItems, location.pathname));
  }, [location.pathname, menuItems, getOpenKeys]);

  // MENU CLICK
  const handleMenuClick = ({ key }) => {
    if (key === "go-home") {
      window.open("/giao-xu", "_blank");
      if (isMobile) closeMobileMenu();
      return;
    }

    navigate(key);

    if (isMobile) {
      closeMobileMenu();
    }
  };

  const renderSidebarContent = (mobile = false) => (
    <div className="sidebar-inner">
      <div className="sidebar-brand-header">
        <img className="sidebar-brand-logo" src={parishLogo} alt="" />
        {(mobile || !collapsed) && (
          <div className="sidebar-brand-copy">
            <strong>Giáo xứ Đồng Quan</strong>
            <span>{userRole === "admin" ? "Ban quản trị" : "Cộng tác viên"}</span>
          </div>
        )}
      </div>

      <nav className="sidebar-menu-scroll" aria-label="Điều hướng quản trị">
        <Menu
          theme="dark"
          selectedKeys={[location.pathname]}
          openKeys={!collapsed || mobile ? openKeys : undefined}
          onOpenChange={setOpenKeys}
          mode="inline"
          inlineIndent={16}
          onClick={handleMenuClick}
          items={menuItems}
        />
      </nav>

      {(mobile || !collapsed) && (
        <div className="sidebar-footer-copyright">© 2026 Giáo xứ Đồng Quan</div>
      )}
    </div>
  );

  return (
    <ConfigProvider theme={sidebarTheme}>
      {isMobile ? (
        <Drawer
          placement="left"
          size="min(336px, 92vw)"
          title="Điều hướng"
          open={mobileOpen}
          onClose={closeMobileMenu}
          className="responsive-sidebar-drawer"
          styles={{ body: { padding: 0 } }}
        >
          {renderSidebarContent(true)}
        </Drawer>
      ) : (
        <Sider
          theme="dark"
          width={264}
          collapsedWidth={72}
          collapsed={collapsed}
          trigger={null}
          className="admin-sidebar"
        >
          {renderSidebarContent()}
        </Sider>
      )}
    </ConfigProvider>
  );
}
