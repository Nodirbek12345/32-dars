import { Menu } from "antd";
import { memo } from "react";
import { NavLink } from "react-router-dom";
import { InboxOutlined, StockOutlined, UserOutlined } from "@ant-design/icons";
import Sider from "antd/es/layout/Sider";
interface IUser {
  fname: string;
  lname: string;
  adress: string;
  role: string;
}
type SidebarProps = {
  collapsed: boolean;
  data: IUser;
};

const Sidebar = ({ collapsed, data }: SidebarProps) => {
  console.log(data?.fname);

  return (
    <div className="h-screen">
      <Sider
        trigger={null}
        collapsible
        collapsed={collapsed}
        className="h-screen  pt-[30px] w-[250px]"
      >
        {!collapsed ? (
          <div className="flex items-center gap-3 px-5">
            <div className="size-10 bg-white rounded-full text- grid place-items-center font-bold">
              {data?.fname.slice(0, 1)}
            </div>
            <div className="flex flex-col text-white">
              <b>{data?.fname}</b>
              <small>{data?.role || "Admin"}</small>
            </div>
          </div>
        ) : (
          <div className="size-10 m-auto bg-white rounded-full text- grid place-items-center font-bold">
            {data?.fname.slice(0, 1)}
          </div>
        )}
        <Menu
          theme="dark"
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
