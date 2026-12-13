import { Toaster } from "react-hot-toast";
import { RouterProvider } from "react-router";
import "./App.css";
import { AuthProvider } from "./context/AuthContext";
import { ThemeProvider } from "./context/ThemeContext";
import AppRouter from "./routes/Routes";

function App() {
  return (
    <>
      <ThemeProvider>
        <AuthProvider>
          <RouterProvider router={AppRouter} />
          <Toaster
            toastOptions={{
              className:
                "bg-gray-100! dark:bg-gray-900! not-dark:shadow-md! dark:border! dark:border-gray-800! text-gray-950! dark:text-gray-50!",
            }}
          />
        </AuthProvider>
      </ThemeProvider>
    </>
  );
}

export default App;
