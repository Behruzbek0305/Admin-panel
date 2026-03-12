import { Button, Drawer, Form, Input } from "antd";
import React, { useEffect } from "react";
import { API } from "../api";
import { urls } from "../data/urls";

function BannerDrawer({
  open,
  setOpen,
  getBanner,
  editingData,
  setEditingData,
}) {
  const [form] = Form.useForm();

  const onClose = () => {
    setOpen(false);
    form.resetFields();
    setEditingData(null);
  };

  const onFinish = (values) => {
    if (editingData) {
      API.patch(urls.banner.edit(editingData.id), values).then((res) => {
        if (res.status === 200) {
          getBanner();
          onClose();
        }
      });
    } else {
      API.post(urls.banner.post, values).then((res) => {
        if (res.status === 201) {
          onClose();
          getBanner();
        }
      });
    }
  };

  useEffect(() => {
    form.setFieldsValue({ ...editingData });
  }, [editingData, form]);
  return (
    <Drawer
      title={`${editingData ? "Edit" : "Add"} banner`}
      closable={{ "aria-label": "Close Button" }}
      onClose={onClose}
      open={open}
    >
      <Form
        name="basic"
        wrapperCol={{ span: 16 }}
        style={{ maxWidth: 600 }}
        initialValues={{ remember: true }}
        onFinish={onFinish}
        autoComplete="off"
        form={form}
      >
        <Form.Item
          label="Title"
          name="title"
          rules={[{ required: true, message: "Please input banner name!" }]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          label="Image"
          name="image"
          rules={[
            { required: true, message: "Please input banner image!" },
            { type: "url", warningOnly: true },
            { type: "string", min: 6 },
          ]}
        >
          <Input />
        </Form.Item>

        <Form.Item label={null}>
          <Button type="primary" htmlType="submit">
            {`${editingData ? "Edit" : "Add"} banner`}
          </Button>
        </Form.Item>
      </Form>
    </Drawer>
  );
}

export default BannerDrawer;
