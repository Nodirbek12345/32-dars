import { memo, type FC } from "react";
import { Button } from "antd";
import { ChevronDown, Search } from "lucide-react";
import { MenuFoldOutlined, MenuUnfoldOutlined } from "@ant-design/icons";
import { NavLink } from "react-router-dom";
interface IUser {
  fname: string;
  lname: string;
  adress: string;
  role: string;
}
interface HeaderProps {
  setCollapsed: any;
  collapsed: boolean;
  data: IUser;
}

const Header: FC<HeaderProps> = ({ collapsed, setCollapsed, data }) => {
  return (
    <div className="flex items-center justify-between bg-white">
      <div className="flex items-center">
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

        <p className="px-5 w-[388px] h-[38px] rounded-[40px] flex items-center gap-3 bg-[#D5D5D5]">
          <Search className="size-[15px] text-gray-500" />
          <input type="text" placeholder="Search" />
        </p>
      </div>
      <div>
        {!collapsed ? (
          <div className="flex items-center gap-3 px-5">
            <div className="size-10 bg-[#D5D5D5]  rounded-full text- grid place-items-center font-bold">
              {data?.fname.slice(0, 1)}
            </div>
            <NavLink to={"/profile"}>
              <div className="flex items-center gap-2">
                <div className="flex flex-col text-center">
                  <b>{data?.fname}</b>
                  <small>
                    {data?.role.slice(0, 1).toUpperCase() +
                      data?.role.slice(1) || "Admin"}
                  </small>
                </div>
                <ChevronDown />
              </div>
            </NavLink>
          </div>
        ) : (
          <div className="size-10 m-auto bg-[#D5D5D5]  mr-3 rounded-full text- grid place-items-center font-bold">
            {data?.fname.slice(0, 1)}
          </div>
        )}
      </div>
    </div>
  );
};

export default memo(Header);
