import { Button, Drawer, Form, Input, InputNumber, Switch } from "antd";
import React, { useEffect } from "react";
import { API } from "../api";
import { urls } from "../data/urls";

function ProductsDrawer({
  open,
  setOpen,
  getProducts,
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
      API.patch(urls.products.edit(editingData.id), values).then((res) => {
        if (res.status === 200) {
          getProducts();
          onClose();
        }
      });
    } else {
      API.post(urls.products.post, values).then((res) => {
        if (res.status === 201) {
          onClose();
          getProducts();
        }
      });
    }
  };

  useEffect(() => {
    form.setFieldsValue({ ...editingData });
  }, [editingData,form]);

  return (
    <Drawer
      title={`${editingData ? "Edit" : "Add"} product`}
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
          label="Name"
          name="name"
          rules={[{ required: true, message: "Please input product name!" }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          label="Price"
          name="price"
          rules={[{ required: true, message: "Please input product price!" }]}
        >
          <InputNumber style={{ width: "100%" }} />
        </Form.Item>
        <Form.Item
          label="Old Price"
          name="old_price"
          rules={[
            { required: true, message: "Please input product old price!" },
          ]}
        >
          <InputNumber style={{ width: "100%" }} />
        </Form.Item>
        <Form.Item
          label="Brend"
          name="brend"
          rules={[{ required: true, message: "Please input product brend!" }]}
        >
          <Input />
        </Form.Item>
        <Form.Item label="Is popular ?" name="is_popular">
          <Switch />
        </Form.Item>
        <Form.Item
          label="Image"
          name="image"
          rules={[
            { required: true, message: "Please input product image!" },
            { type: "url", warningOnly: true },
            { type: "string", min: 6 },
          ]}
        >
          <Input />
        </Form.Item>

        <Form.Item label={null}>
          <Button type="primary" htmlType="submit">
            {`${editingData ? "Edit" : "Add"} product`}
          </Button>
        </Form.Item>
      </Form>
    </Drawer>
  );
}

export default ProductsDrawer;
