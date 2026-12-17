import { createBrowserRouter, type RouteObject } from "react-router";
import PanelLayout from "../layouts/support-panel/PanelLayout";
import AddCategory from "../pages/AddCategory";
import AddCustomer from "../pages/AddCustomer";
import AddTicket from "../pages/AddTicket";
import Auth from "../pages/Auth";
import Categories from "../pages/Categories";
import Customers from "../pages/Customers";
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
              { path: "new", element: <AddTicket /> },
              {
                path: ":ticketId",
                children: [
                  { index: true, element: <SingleTicketDetails /> },
                  { path: "edit", element: <AddTicket /> },
                ],
              },
            ],
          },
          {
            path: "categories",
            children: [
              { index: true, element: <Categories /> },
              { path: "new", element: <AddCategory /> },
              {
                path: ":categoryId/edit",
                element: <AddCategory />,
              },
            ],
          },
          {
            path: "customers",
            children: [
              { index: true, element: <Customers /> },
              { path: "new", element: <AddCustomer /> },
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
