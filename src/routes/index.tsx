import { createBrowserRouter } from "react-router";
import Layout from "../Layout";
import Home from "../Home";
import Search from "../Search";
import NotFound from "../NotFound";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true, // 路径为 / 时，Outlet 显示这个
        element: <Home />,
      },
      {
        path: "search", // 路径为 /search 时，Outlet 显示这个
        element: <Search />,
      },
      { path: "*", element: <NotFound /> }
    ],
  },
]);

export default router;