import { Navigate, Outlet } from "react-router";
import LoadingPage from "../../layouts/loading/LoadingPage";
import useAuth from "../providers/auth/useAuth";

function ProtectedRoute() {
  const { user, isInitializing } = useAuth();
  if (isInitializing) return <LoadingPage />;
  if (!user) return <Navigate to="/auth" replace />;
  return <Outlet />;
}

export default ProtectedRoute;
