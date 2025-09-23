import { memo, useEffect, useState } from "react";
import Sidebar from "./components/Sidebar";
import { Outlet } from "react-router-dom";
import { useAuth } from "../features/auth/service/useAuth";
import { useDispatch } from "react-redux";
import { removeToken } from "../features/auth/store/authSlice";

import Header from "./components/Header";

const DashboardLayout = () => {
  const [collapsed, setCollapsed] = useState<boolean>(false);
  const { getAuthMe } = useAuth();
  const { isError, data: user } = getAuthMe();
  const dis = useDispatch();
  console.log(user);

  useEffect(() => {
    if (isError) {
      dis(removeToken());
    }
  }, [isError]);
  return (
    <div className="flex ">
      <Sidebar collapsed={collapsed} />
      <main className="flex-1">
        <Header setCollapsed={setCollapsed} collapsed={collapsed} data={user?.data}/>

        <Outlet />
      </main>
    </div>
  );
};

export default memo(DashboardLayout);
