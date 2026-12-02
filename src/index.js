import React from "react";
import ReactDOM from "react-dom/client";
import { ConfigProvider, Empty } from "antd";
import "antd/dist/reset.css";
import App from "./App";
import { UserProvider } from "./context/UserContext";
import { RagProvider } from "./context/RagContext"; // Import RagProvider của bạn
import "leaflet/dist/leaflet.css";
import "./index.css";
import "./styles/components.css";
import "./styles/module-views.css";
import { parishTheme } from "./styles/parishTheme";

ConfigProvider.config({
  holderRender: (children) => (
    <ConfigProvider theme={parishTheme}>{children}</ConfigProvider>
  ),
});
function renderEmpty() {
  return <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="Chưa có dữ liệu" />;
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <ConfigProvider theme={parishTheme} renderEmpty={renderEmpty}>
    <UserProvider>
      <RagProvider>
        <App />
      </RagProvider>
    </UserProvider>
  </ConfigProvider>,
);
