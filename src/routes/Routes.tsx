import { createBrowserRouter, type RouteObject } from "react-router";
import PanelLayout from "../layouts/support-panel/PanelLayout";
import Auth from "../pages/Auth";
import Dashboard from "../pages/Dashboard";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <PanelLayout />,
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
    ],
  },
  {
    path: "/auth",
    element: <Auth />,
  },
];

export default createBrowserRouter(routes);
