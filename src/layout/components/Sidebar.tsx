import { Menu } from "antd";
import { memo } from "react";
import { NavLink } from "react-router-dom";
import { InboxOutlined, StockOutlined, UserOutlined } from "@ant-design/icons";
import Sider from "antd/es/layout/Sider";

type SidebarProps = {
  collapsed: boolean;
};

const Sidebar = ({ collapsed }: SidebarProps) => {
  return (
    <div className="h-screen">
      <Sider
        theme="light"
        trigger={null}
        collapsible
        collapsed={collapsed}
        className="h-screen  pt-[30px] w-[250px]"
      >
        {!collapsed ? <p className="text-[20px] text-[#4880FF] font-bold text-center mb-3">Dash<span className="text-black">Stack</span></p> : <p className="text-[20px] text-[#4880FF] font-bold text-center mb-3">Dash</p>}
        <Menu
          theme="light"
          mode="inline"
          items={[
            {
              key: "1",
              icon: <StockOutlined />,
              label: <NavLink to={"/"}>Statistic</NavLink>,
            },
            {
              key: "2",
              icon: <UserOutlined />,
              label: <NavLink to={"/user"}>User</NavLink>,
            },
            {
              key: "3",
              icon: <InboxOutlined />,
              label: <NavLink to={"/product"}>Product</NavLink>,
            },
          ]}
        />
      </Sider>
    </div>
  );
};

export default memo(Sidebar);
