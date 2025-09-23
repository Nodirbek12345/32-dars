import { lazy, memo } from "react";
import { useRoutes } from "react-router-dom";
// import NotFound from "../shared/components/not-found/notFound";

const DashboardLayout = lazy(() => import("../layout/DashboardLayout"));

const Statistic = lazy(() => import("../features/statistic/pages/Statistic"));
const Users = lazy(() => import("../features/user/pages/user"));

const Products = lazy(() => import("../features/products/pages/product"));
const ProductsTab = lazy(
  () => import("../features/products/pages/tab_page/products_tab")
);
const CategorysTab = lazy(
  () => import("../features/products/pages/tab_page/categorys_tab")
);

const Auth = lazy(() => import("../features/auth/pages/Auth"));
const Login = lazy(() => import("../features/auth/pages/Login"));
const Register = lazy(() => import("../features/auth/pages/Register"));
const Otp = lazy(() => import("../features/auth/pages/Otp"));
const Profile = lazy(()=>import("../features/profile/index"))
const AppRoutes = () => {
  return useRoutes([
    {
      path: "/",
      element: <Auth />,
      children: [
        {
          path: "",
          element: <DashboardLayout />,
          children: [
            {
              index: true,
              element: <Statistic />,
            },
            {
              path: "/product",
              element: <Products />,
              children: [
                {
                  index: true,
                  element: <ProductsTab />,
                },
                {
                  path: "category",
                  element: <CategorysTab />,
                },
              ],
            },
            {
              path: "/user",
              element: <Users />,
            },
            {
              path: "/profile",
              element: <Profile />,
            },
          ],
        },
      ],
    },
    {
      path: "/login",
      element: <Login />,
    },
    {
      path: "/register",
      element: <Register />,
    },
    {
      path: "/otp",
      element: <Otp />,
    },
    // {
    //   path: "*",
    //   element: <NotFound />,
    // },
  ]);
};

export default memo(AppRoutes);