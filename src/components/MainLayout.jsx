import { Avatar, Button, Dropdown, Flex, Layout, Menu, theme } from "antd"; // theme ni import qiling
import React, { useContext, useState } from "react";
import { Route, Routes } from "react-router";
import DashboardPage from "../pages/DashboardPage";
import ProductsPage from "../pages/ProductsPage";
import BannerPage from "../pages/BannerPage";
import CategoryPage from "../pages/CategoryPage";
import {
  MenuUnfoldOutlined,
  MenuFoldOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { sidebarMenu } from "../data/sidebarMenu";
import { UserContext } from "../contexts/UserContext";
import LoginPage from "../pages/LoginPage";
const { Header, Sider, Content } = Layout;
const { useToken } = theme;

function MainLayout() {
  const { logout } = useContext(UserContext);

  const [collapsed, setCollapsed] = useState(false);

  const {
    token: { colorBgContainer, borderRadiusLG },
  } = useToken();

  function handleLogout() {
    logout();
  }

  const logoutMenu = [
    {
      label: (
        <Button type="text" onClick={handleLogout}>
          Log Out
        </Button>
      ),
      key: "1",
    },
  ];

  return (
    <Layout>
      <Sider trigger={null} collapsible collapsed={collapsed}>
        <div className="demo-logo-vertical" />
        <Menu
          theme="dark"
          mode="inline"
          defaultSelectedKeys={["1"]}
          items={sidebarMenu}
        />
      </Sider>
      <Layout>
        <Header style={{ padding: 0, background: colorBgContainer }}>
          <Flex align="center" justify="space-between">
            <Button
              type="text"
              icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
              onClick={() => setCollapsed(!collapsed)}
              style={{
                fontSize: "16px",
                width: 64,
                height: 64,
              }}
            />
            <Dropdown menu={{ items: logoutMenu }} trigger={["click"]}>
              <Avatar size={48} icon={<UserOutlined />} />
            </Dropdown>
          </Flex>
        </Header>
        <Content
          style={{
            margin: "24px 16px",
            padding: 24,
            minHeight: 280,
            background: colorBgContainer,
            borderRadius: borderRadiusLG,
          }}>
          <Routes>
            <Route element={<DashboardPage />} path="/" />
            <Route element={<ProductsPage />} path="/products" />
            <Route element={<BannerPage />} path="/banner" />
            <Route element={<CategoryPage />} path="/category" />
            <Route element={<LoginPage />} path="/login" />
            <Route element={<DashboardPage />} path="*" />
          </Routes>
        </Content>
      </Layout>
    </Layout>
  );
}

export default MainLayout;
