import React, { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Layout,
  Dropdown,
  Space,
  Avatar,
  Typography,
  Badge,
  Tooltip,
  Button,
  notification,
  Empty,
  message,
  Grid,
} from "antd";

import {
  UserOutlined,
  LogoutOutlined,
  SettingOutlined,
  BellOutlined,
  QuestionCircleOutlined,
  MenuUnfoldOutlined,
  MenuFoldOutlined,
  MenuOutlined,
  CalendarOutlined,
  HistoryOutlined,
  CheckCircleOutlined,
} from "@ant-design/icons";

import { useUser } from "../../context/UserContext";
import socket from "../../socket/socket";
import {
  getNotificationsToday,
  markAllNotificationsAsRead,
} from "../../api/notificationApi";
import HelpModal from "../../components/HelpModal";

const { Header } = Layout;
const { Text } = Typography;
const { useBreakpoint } = Grid;

const primaryNavy = "var(--color-primary)";
const accentGold = "var(--color-accent)";

const DEFAULT_TITLE = "Giáo xứ Đồng Quan";

export default function AdminHeader({
  collapsed,
  setCollapsed,
  mobileOpen,
  onOpenMobileMenu,
}) {
  const navigate = useNavigate();
  const { user, logout } = useUser();
  const screens = useBreakpoint();

  const isMobile = !screens.xl;

  const [notifyCount, setNotifyCount] = useState(0);
  const [notifications, setNotifications] = useState([]);
  const [helpOpen, setHelpOpen] = useState(false);

  // FETCH NOTIFICATIONS
  const fetchNotifications = useCallback(async () => {
    try {
      const res = await getNotificationsToday();
      const dataList = res?.data || [];

      setNotifications(dataList);
      setNotifyCount(dataList.filter((item) => !item.is_read).length);
    } catch (err) {
      console.error("Lỗi tải thông báo:", err);
    }
  }, []);

  useEffect(() => {
    fetchNotifications();
  }, [fetchNotifications]);

  // SOCKET NOTIFICATION
  useEffect(() => {
    const handleNotification = (data) => {
      const standardizedData = {
        id: data.id || Date.now() + Math.random(),
        title: data.title || "Thông báo hệ thống",
        content: data.content || data.message || "",
        type: data.type || "system",
        is_read: false,
        created_at: data.created_at || new Date(),
      };

      setNotifyCount((prev) => prev + 1);
      setNotifications((prev) => [standardizedData, ...prev]);

      notification.info({
        message: standardizedData.title,
        description: standardizedData.content,
        placement: "topRight",
        icon:
          standardizedData.type === "today_mass" ? (
            <CalendarOutlined style={{ color: accentGold }} />
          ) : (
            <HistoryOutlined style={{ color: primaryNavy }} />
          ),
      });

      if (
        document.hidden &&
        "Notification" in window &&
        Notification.permission === "granted"
      ) {
        new Notification(standardizedData.title, {
          body: standardizedData.content,
          tag: "church-notification",
        });
      }
    };

    socket.on("notification", handleNotification);

    return () => {
      socket.off("notification", handleNotification);
    };
  }, []);

  // BROWSER NOTIFICATION
  useEffect(() => {
    if ("Notification" in window && Notification.permission === "default") {
      Notification.requestPermission().catch((err) => {
        console.warn("Không thể xin quyền thông báo:", err);
      });
    }
  }, []);

  // DOCUMENT TITLE
  useEffect(() => {
    document.title =
      notifyCount > 0 ? `(${notifyCount}) Thông báo mới` : DEFAULT_TITLE;
  }, [notifyCount]);

  useEffect(() => {
    let interval = null;

    if (notifyCount > 0 && document.hidden) {
      interval = setInterval(() => {
        document.title =
          document.title === "🔔 Có thông báo mới!"
            ? DEFAULT_TITLE
            : "🔔 Có thông báo mới!";
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [notifyCount]);

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (!document.hidden) {
        document.title =
          notifyCount > 0 ? `(${notifyCount}) Thông báo mới` : DEFAULT_TITLE;
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [notifyCount]);

  // MARK ALL AS READ
  const clearNotifications = async () => {
    try {
      await markAllNotificationsAsRead();

      setNotifyCount(0);
      document.title = DEFAULT_TITLE;

      setNotifications((prev) =>
        prev.map((item) => ({
          ...item,
          is_read: 1,
        })),
      );

      message.success("Đã đánh dấu đọc tất cả thông báo");
    } catch (err) {
      console.error("Lỗi cập nhật thông báo:", err);
      message.error("Lỗi khi cập nhật thông báo");
    }
  };

  // FORMAT TIME
  const formatNotifyTime = (date) => {
    if (!date) return "";

    const diffMs = new Date() - new Date(date);
    const diffMins = Math.floor(diffMs / 60000);

    if (diffMins < 1) return "Vừa xong";
    if (diffMins < 60) return `${diffMins} phút trước`;

    return new Date(date).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // USER MENU
  const menuItems = [
    {
      key: "profile",
      icon: <UserOutlined />,
      label: "Thông tin cá nhân",
    },
    {
      key: "settings",
      icon: <SettingOutlined />,
      label: "Cài đặt hệ thống",
    },
    {
      type: "divider",
    },
    {
      key: "logout",
      icon: <LogoutOutlined />,
      label: "Đăng xuất",
      danger: true,
    },
  ];

  // NOTIFICATION DROPDOWN
  const notificationDropdown = () => (
    <div className="ah-notification-panel">
      <div className="ah-notification-header">
        <div className="ah-notification-heading">
          <div className="ah-notification-title">Thông báo</div>

          <Text className="ah-notification-subtitle">
            Hoạt động và lịch mục vụ
          </Text>
        </div>

        {notifyCount > 0 && (
          <Button
            size="small"
            type="text"
            icon={<CheckCircleOutlined />}
            onClick={clearNotifications}
            className="ah-clear-button"
          >
            Đọc tất cả
          </Button>
        )}
      </div>

      <div className="ah-notification-body">
        {notifications.length === 0 ? (
          <div className="ah-empty">
            <Empty
              description="Chưa có thông báo mới nào"
              image={Empty.PRESENTED_IMAGE_SIMPLE}
            />
          </div>
        ) : (
          <div className="ah-notification-list">
            {notifications.map((item) => {
              const isMass = item.type === "today_mass";

              return (
                <div
                  key={item.id}
                  className={`ah-notification-item ${
                    !item.is_read ? "unread" : ""
                  } ${isMass ? "mass" : "system"}`}
                >
                  {!item.is_read && <span className="ah-unread-dot" />}

                  <Space
                    align="start"
                    size={12}
                    className="ah-notification-row"
                  >
                    <Avatar
                      size={38}
                      className={`ah-notification-avatar ${
                        isMass ? "mass" : "system"
                      }`}
                      icon={isMass ? <CalendarOutlined /> : <HistoryOutlined />}
                    />

                    <div className="ah-notification-content">
                      <div className="ah-notification-item-title">
                        {item.title}
                      </div>

                      <div className="ah-notification-item-description">
                        {item.content}
                      </div>

                      <div className="ah-notification-time">
                        {formatNotifyTime(item.created_at)}
                      </div>
                    </div>
                  </Space>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );

  // USER AVATAR
  const userAvatarUrl = user?.avatar
    ? user.avatar.startsWith("http")
      ? user.avatar
      : `${process.env.REACT_APP_API_URL}${user.avatar}`
    : null;

  // ROLE
  const translateRole = (role) => {
    if (role === "priest") return "Linh mục Chánh xứ";
    if (role === "admin") return "Ban Quản Trị";
    return "Hội đồng Mục vụ";
  };

  // MENU CLICK
  const handleMenuClick = ({ key }) => {
    if (key === "logout") {
      logout();
    } else if (key === "settings") {
      navigate("/settings");
    } else if (key === "profile") {
      navigate("/profile");
    }
  };

  // RESPONSIVE MENU
  const handleCollapseClick = () => {
    if (isMobile) {
      onOpenMobileMenu?.();
      return;
    }

    setCollapsed?.(!collapsed);
  };

  return (
    <Header className="admin-header">
      {/* LEFT */}
      <div className="ah-left">
        <Button
          type="text"
          icon={
            isMobile ? (
              <MenuOutlined />
            ) : collapsed ? (
              <MenuUnfoldOutlined />
            ) : (
              <MenuFoldOutlined />
            )
          }
          onClick={handleCollapseClick}
          className="ah-collapse-button"
          aria-label={isMobile ? "Mở điều hướng" : collapsed ? "Mở rộng điều hướng" : "Thu gọn điều hướng"}
          aria-expanded={isMobile ? mobileOpen : !collapsed}
        />

        <span className="ah-brand">
          {isMobile ? "Giáo xứ Đồng Quan" : "Không gian quản trị"}
        </span>
      </div>

      {/* RIGHT */}
      <div className="ah-right">
        <Tooltip title="Hướng dẫn sử dụng">
          <Button
            type="text"
            shape="circle"
            className="ah-action-button ah-help-button"
            icon={<QuestionCircleOutlined />}
            onClick={() => setHelpOpen(true)}
            aria-label="Hướng dẫn sử dụng"
          />
        </Tooltip>

        {/* NOTIFICATION */}
        <Dropdown
          trigger={["click"]}
          placement="bottomRight"
          popupRender={notificationDropdown}
          getPopupContainer={() => document.body}
        >
          <Badge
            count={notifyCount}
            size="small"
            color="var(--color-danger)"
            offset={[-2, 5]}
            overflowCount={99}
          >
            <Button
              type="text"
              shape="circle"
              className={`ah-action-button ${
                notifyCount > 0 ? "has-notify" : ""
              }`}
              icon={<BellOutlined />}
              aria-label="Thông báo"
            />
          </Badge>
        </Dropdown>

        <div className="ah-divider" />

        {/* USER PROFILE */}
        <Dropdown
          menu={{
            items: menuItems,
            onClick: handleMenuClick,
          }}
          placement="bottomRight"
          trigger={["click"]}
        >
          <button type="button" className="ah-user-profile" aria-label="Menu tài khoản" aria-haspopup="menu">
            <div className="ah-user-info">
              <div className="ah-user-name">
                {user?.username || user?.full_name || "Quản trị viên"}
              </div>

              <div className="ah-user-role">{translateRole(user?.role)}</div>
            </div>

            <Avatar
              size={36}
              className={`ah-user-avatar ${
                user?.role === "priest" ? "priest" : "staff"
              }`}
              src={userAvatarUrl}
              icon={<UserOutlined />}
            />
          </button>
        </Dropdown>
      </div>

      <HelpModal open={helpOpen} onCancel={() => setHelpOpen(false)} />
    </Header>
  );
}
