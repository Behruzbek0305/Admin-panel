import React, { useEffect, useState } from "react";
import { Button, Flex, Image, Popconfirm, Space, Table } from "antd";
import { API } from "../api";
import { urls } from "../data/urls";
import { EditOutlined, DeleteOutlined } from "@ant-design/icons";
import BannerDrawer from "../components/BannerDrawer";

function BannerPage() {
  const [data, setData] = useState([]);
  const [open, setOpen] = useState(false);
  const [editingData, setEditingData] = useState(null);

  function getBanner() {
    API.get(urls.banner.get).then((res) => setData(res));
  }

  const showDrawer = () => {
    setOpen(true);
  };

  useEffect(() => {
    getBanner();
  }, []);

  const confirmEdit = (item) => {
    setEditingData(item);
    showDrawer();
  };

  const confirm = (id) => {
    API.delete(urls.banner.delete(id)).then((res) => {
      if (res.status === 200) {
        getBanner();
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
      title: "Title",
      dataIndex: "title",
      key: "Title",
    },
    {
      title: "Image",
      dataIndex: "image",
      key: "Image",
      render: (image) => <Image src={image} width={100} />,
    },
    {
      title: "Action",
      key: "Action",
      render: (_, record) => (
        <Space size="middle">
          <Popconfirm
            title="Edit the banner"
            description="Are you sure to edit this banner?"
            onConfirm={() => confirmEdit(record)}
            okText="Yes"
            cancelText="No"
          >
            <Button color="default" variant="outlined">
              <EditOutlined />
            </Button>
          </Popconfirm>
          <Popconfirm
            title="Delete the banner"
            description="Are you sure to delete this banner?"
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
          + Add banner
        </Button>
      </Flex>
      <Table columns={columns} dataSource={data.data} rowKey={"id"} />
      <BannerDrawer
        open={open}
        setOpen={setOpen}
        getBanner={getBanner}
        editingData={editingData}
        setEditingData={setEditingData}
      />
    </>
  );
}

export default BannerPage;
