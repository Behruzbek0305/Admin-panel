import { Button, Form, Input, message } from "antd";
import React, { useContext } from "react";
import { API } from "../api";
import { urls } from "../data/urls";
import { UserContext } from "../contexts/UserContext";

function LoginPage() {
  const { login } = useContext(UserContext);
  const [messageApi, contextHolder] = message.useMessage();
  const [form] = Form.useForm();

  // const onFinish = (values) => {

  // };

  function onLogin() {
    let values = form.getFieldsValue();
    API.post(urls.auth, values)
      .then((res) => {
        login(res.data.token);
      })
      .catch((err) => {
        if (err.status === 401 && err.response.data.error === "Unauthorized") {
          messageApi.open({
            type: "error",
            content: "Login yoki parol xato!!!",
          });
        }
      });
  }

  function onRegister() {
    let values = form.getFieldsValue();
    API.post(urls.register, values).then((res) => {
      login(res.data.token);
    });
  }

  return (
    <div className="form">
      {contextHolder}
      <div className="form-wrap">
        <Form
          name="basic"
          initialValues={{ remember: true }}
          // onFinish={onFinish}
          autoComplete="off"
          form={form}>
          <Form.Item
            label="Username"
            name="username"
            rules={[
              { required: true, message: "Please input your username!" },
            ]}>
            <Input />
          </Form.Item>

          <Form.Item
            label="Password"
            name="password"
            rules={[
              { required: true, message: "Please input your password!" },
            ]}>
            <Input.Password />
          </Form.Item>

          <Form.Item label={null}>
            <Button
              onClick={onRegister}
              className="login-button"
              type="primary"
              htmlType="submit">
              Sing Up
            </Button>
            <Button
              onClick={onLogin}
              className="login-button"
              type="primary"
              htmlType="submit">
              Login
            </Button>
          </Form.Item>
        </Form>
      </div>
    </div>
  );
}

export default LoginPage;
