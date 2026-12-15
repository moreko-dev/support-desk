import { createBrowserRouter, type RouteObject } from "react-router";
import PanelLayout from "../layouts/support-panel/PanelLayout";
import AddTickets from "../pages/AddTickets";
import Auth from "../pages/Auth";
import Dashboard from "../pages/Dashboard";
import SingleTicketDetails from "../pages/SingleTicketDetails";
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
              { path: "new", element: <AddTickets /> },
              {
                path: ":ticketId",
                children: [
                  { index: true, element: <SingleTicketDetails /> },
                  { path: "edit", element: <>Single ticket edit</> },
                ],
              },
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
