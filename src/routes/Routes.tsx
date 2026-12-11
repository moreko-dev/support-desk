import { createBrowserRouter, type RouteObject } from "react-router";
import PanelLayout from "../layouts/PanelLayout";
import Auth from "../pages/auth/Auth";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <PanelLayout />,
    children: [],
  },
  {
    path: "/auth",
    element: <Auth />,
  },
];

export default createBrowserRouter(routes);
