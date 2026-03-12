import { Button, Flex, Image, Space, Table, Popconfirm } from "antd";
import React, { useEffect, useState } from "react";
import { EditOutlined, DeleteOutlined } from "@ant-design/icons";
import { API } from "../api";
import { urls } from "../data/urls";
import ProductsDrawer from "../components/ProductsDrawer";

function ProductsPage() {
  const [data, setData] = useState([]);
  const [open, setOpen] = useState(false);
  const [editingData, setEditingData] = useState(null)

  function getProducts() {
    API.get(urls.products.get).then((res) => setData(res));
  }

  const showDrawer = () => {
    setOpen(true);
  };

  useEffect(() => {
    getProducts();
  }, []);

  const confirmEdit = (item) => {
    setEditingData(item)
    showDrawer()
  }

  const confirm = (id) => {
    API.delete(urls.products.delete(id)).then((res) => {
      if (res.status === 200) {
        getProducts();
      }
    });
  };

  const columns = [
    {
      title: "ID",
      dataIndex: "id",
      key: "ID",
    },
    {
      title: "Name",
      dataIndex: "name",
      key: "Name",
    },
    {
      title: "Image",
      dataIndex: "image",
      key: "Image",
      render: (image) => <Image src={image} width={80} />,
    },
    {
      title: "Price",
      dataIndex: "price",
      key: "Price",
    },
    {
      title: "Action",
      key: "Action",
      render: (_, record) => (
        <Space size="middle">
          <Popconfirm
            title="Edit the product"
            description="Are you sure to edit this product?"
            onConfirm={() => confirmEdit(record)}
            okText="Yes"
            cancelText="No"
          >
          <Button color="default" variant="outlined">
            <EditOutlined />
          </Button>
          </Popconfirm>
          <Popconfirm
            title="Delete the product"
            description="Are you sure to delete this product?"
            onConfirm={() => confirm(record.id)}
            okText="Yes"
            cancelText="No"
          >
            <Button color="danger" variant="outlined">
              <DeleteOutlined />
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <>
      <Flex justify="end" style={{ marginBottom: "24px" }}>
        <Button type="primary" onClick={showDrawer}>
          {" "}
          + Add product
        </Button>
      </Flex>
      <Table columns={columns} dataSource={data.data} rowKey={"id"} />
      <ProductsDrawer open={open} setOpen={setOpen} getProducts={getProducts} editingData={editingData} setEditingData={setEditingData}  />
    </>
  );
}

export default ProductsPage;
