import React, { useState, useEffect } from "react";
import {
  Form,
  Input,
  Button,
  message,
  Typography,
  Checkbox,
  Spin,
} from "antd";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useUser } from "../context/UserContext";
import churchPhoto from "../assets/images/logologin.jpg";
import parishLogo from "../assets/images/logoweb.png";
import "../styles/public-pages.css";

const { Text } = Typography;

export default function Login() {
  const navigate = useNavigate();
  const { login } = useUser();
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();

  useEffect(() => {
    const savedUser = localStorage.getItem("remember_me");
    if (savedUser) {
      try {
        const { email, password } = JSON.parse(savedUser);
        form.setFieldsValue({ email, password, remember: true });
      } catch (e) {
        console.error("Failed to parse remember_me data");
      }
    }
  }, [form]);

  const onFinish = async (values) => {
    setLoading(true);
    try {
      const res = await api.post("/auth/login", values);

      if (res.data?.token) {
        if (values.remember) {
          localStorage.setItem(
            "remember_me",
            JSON.stringify({ email: values.email, password: values.password }),
          );
        } else {
          localStorage.removeItem("remember_me");
        }

        login(res.data.token);
        message.success("Bản khai hợp lệ! Xin chào Quản trị viên.");

        // Delay nhẹ cho người dùng cảm nhận được phản hồi
        setTimeout(() => navigate("/giao-xu"), 800);
      }
    } catch (error) {
      const msg = error?.response?.data?.message || "Đăng nhập thất bại!";
      message.error(msg);
      setLoading(false);
    }
  };

  return (
    <main className="login-page">
      <aside className="login-photo" aria-label="Nhà thờ Giáo xứ Đồng Quan">
        <img src={churchPhoto} alt="" className="login-photo-image" />
        <div className="login-photo-caption">
          <blockquote>
            Người ta sống không chỉ nhờ cơm bánh, nhưng còn nhờ mọi lời miệng Thiên Chúa phán ra.
          </blockquote>
          <span>Mt 4,4</span>
          <p>Giáo phận Thái Bình · Giáo hạt Kiến Xương</p>
        </div>
      </aside>

      <section className="login-content" aria-labelledby="login-title">
        <div className="login-card">
          <div className="public-brand">
            <img src={parishLogo} alt="" />
            <span>Giáo xứ Đồng Quan</span>
          </div>

          <h1 id="login-title" className="public-title">Đăng nhập</h1>
          <p className="public-description">Truy cập hệ thống quản trị mục vụ.</p>

          <Form
            form={form}
            layout="vertical"
            onFinish={onFinish}
            initialValues={{ remember: true }}
          >
            <Form.Item
              label="Email"
              name="email"
              rules={[
                { required: true, message: "Vui lòng nhập Email tài khoản!" },
                { type: "email", message: "Định dạng Email không hợp lệ!" },
              ]}
            >
              <Input autoComplete="username" inputMode="email" placeholder="name@example.com" size="large" />
            </Form.Item>

            <Form.Item
              label="Mật khẩu"
              name="password"
              rules={[{ required: true, message: "Vui lòng nhập Mật khẩu!" }]}
            >
              <Input.Password autoComplete="current-password" size="large" />
            </Form.Item>

            <div className="login-options">
              <Form.Item name="remember" valuePropName="checked" noStyle>
                <Checkbox>Ghi nhớ thông tin đăng nhập</Checkbox>
              </Form.Item>
              <Button
                type="link"
                className="login-forgot"
                onClick={() =>
                  message.info("Vui lòng liên hệ Admin (0336041807) để cấp lại mật khẩu!")
                }
              >
                Quên mật khẩu?
              </Button>
            </div>

            <Button type="primary" htmlType="submit" block size="large" loading={loading}>
              Đăng nhập
            </Button>
          </Form>

          <footer className="login-credits">
            <Text type="secondary">© 2026 Giáo xứ Đồng Quan</Text>
            <Text type="secondary">Phát triển & bảo trì bởi HT Developer</Text>
          </footer>
        </div>
      </section>

      {loading && (
        <div className="login-busy" role="status">
          <div>
            <Spin size="large" />
            <strong>Đang đăng nhập…</strong>
          </div>
        </div>
      )}
    </main>
  );
}
