import React from "react";
import { Button } from "antd";
import { PlusOutlined } from "@ant-design/icons";

export default function AppButton({
  children = "Thêm mới",
  type = "primary",
  icon = <PlusOutlined />,
  size = "middle",
  className = "",
  htmlType = "button",
  ...props
}) {
  return (
    <Button
      type={type}
      icon={icon}
      size={size}
      htmlType={htmlType}
      className={`faith-app-button faith-app-button-${type} ${className}`}
      {...props}
    >
      {children}
    </Button>
  );
}
