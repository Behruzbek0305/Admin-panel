import {
  BoldOutlined,
  DashboardOutlined,
  DownOutlined,
  ProductOutlined,
} from "@ant-design/icons";
import { Link } from "react-router";

export const sidebarMenu = [
  {
    key: "1",
    icon: <DashboardOutlined />,
    label: <Link to="/">Dashboard</Link>,
  },
  {
    key: "2",
    icon: <ProductOutlined />,
    label:<Link to="/products">Products</Link> ,
  },
  {
    key: "3",
    icon: <BoldOutlined />,
    label: <Link to="/banner">Banner</Link>,
  },
  {
    key: "4",
    icon: <DownOutlined />,
    label: <Link to="/category">Category</Link>,
  },
];
