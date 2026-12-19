import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";
import { RouterProvider } from "react-router";
import { queryClient } from "../../lib/tanstack/queryClient";
import AppRouter from "../routes/Routes";
import AuthProvider from "./auth/AuthProvider";
import ThemeProvider from "./theme/ThemeProvider";

function AppProvider() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <QueryClientProvider client={queryClient}>
          <RouterProvider router={AppRouter} />
          <Toaster
            toastOptions={{
              className: [
                "bg-gray-100! dark:bg-gray-900! not-dark:shadow-md!",
                "dark:border! dark:border-gray-800!",
                "text-gray-950! dark:text-gray-50!",
              ].join(" "),
            }}
          />
        </QueryClientProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default AppProvider;
