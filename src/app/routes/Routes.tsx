import { createBrowserRouter, type RouteObject } from "react-router";
import NotFound from "../../layouts/not-found/NotFount";
import PanelLayout from "../../layouts/support-panel/PanelLayout";
import Auth from "../../pages/Auth";
import Categories from "../../pages/Categories";
import CategoryFormPage from "../../pages/CategoryFormPage";
import { default as CustomerFormPage } from "../../pages/CustomerFormPage";
import Customers from "../../pages/Customers";
import Dashboard from "../../pages/Dashboard";
import SingleTicketDetails from "../../pages/SingleTicketDetails";
import AddTicket from "../../pages/TicketFormPage";
import Tickets from "../../pages/Tickets";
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
              { path: "new", element: <CategoryFormPage /> },
              {
                path: ":categoryId/edit",
                element: <CategoryFormPage />,
              },
            ],
          },
          {
            path: "customers",
            children: [
              { index: true, element: <Customers /> },
              { path: "new", element: <CustomerFormPage /> },
              {
                path: ":customerId/edit",
                element: <CustomerFormPage />,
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
  {
    path: "/*",
    element: <NotFound />,
  },
];

export default createBrowserRouter(routes);
