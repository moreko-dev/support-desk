import { createBrowserRouter, type RouteObject } from "react-router";
import PanelLayout from "../layouts/support-panel/PanelLayout";
import Auth from "../pages/Auth";
import Dashboard from "../pages/Dashboard";
import Tickets from "../pages/Tickets";
import ProtectedRoute from "./ProtectedRoute";

const routes: RouteObject[] = [
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: "/",
        element: <PanelLayout />,
        children: [
          {
            index: true,
            element: <Dashboard />,
          },
          {
            path: "tickets",
            children: [
              { index: true, element: <Tickets /> },
              { path: "add", element: <>افزون تیکت</> },
              { path: ":ticketStatus", element: <>فیلتر تیکت‌ها</> },
            ],
          },
        ],
      },
    ],
  },
  {
    path: "/auth",
    element: <Auth />,
  },
];

export default createBrowserRouter(routes);
