import { memo } from "react";

import { Outlet } from "react-router-dom";
import TabNav from "../components/tab-nav/tab-nav";

const Products = () => {
  return (
    <>
      <title>Dashboard | Products</title>
        <TabNav />
        <Outlet />
    </>
  );
};

export default memo(Products);