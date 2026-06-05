import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import { Layout, Menu, Drawer, Button, Spin } from "antd";
import { MenuOutlined } from "@ant-design/icons";
import { lazy, Suspense, useState } from "react";
import "./App.css";

const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));
const Products = lazy(() => import("./pages/Products"));
const Contact = lazy(() => import("./pages/Contact"));

const { Header, Content } = Layout;

function Navigation() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const items = [
    { key: "/", label: "Home" },
    { key: "/about", label: "About" },
    { key: "/products", label: "Products" },
    { key: "/contact", label: "Contact" },
  ];

  const handleMenuClick = ({ key }) => {
    navigate(key);
    setOpen(false);
  };

  return (
    <Layout>
      <Header className="header">
        <div className="logo">My App</div>

        {/* Desktop Menu */}
        <div className="desktop-menu">
          <Menu
            theme="dark"
            mode="horizontal"
            items={items}
            onClick={handleMenuClick}
          />
        </div>

        {/* Mobile Menu Button */}
        <Button
          className="mobile-btn"
          icon={<MenuOutlined />}
          onClick={() => setOpen(true)}
        />

        {/* Mobile Drawer */}
        <Drawer
          title="Menu"
          placement="right"
          open={open}
          onClose={() => setOpen(false)}
        >
          <Menu
            mode="vertical"
            items={items}
            onClick={handleMenuClick}
          />
        </Drawer>
      </Header>

      <Content style={{ padding: 20 }}>
        <Suspense
          fallback={
            <div style={{ textAlign: "center", marginTop: 50 }}>
              <Spin size="large" />
            </div>
          }
        >
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/products" element={<Products />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </Suspense>
      </Content>
    </Layout>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Navigation />
    </BrowserRouter>
  );
}