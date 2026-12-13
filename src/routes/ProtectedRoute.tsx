import { Navigate, Outlet } from "react-router";
import LoadingPage from "../feature/loading/LoadingPage";
import useAuth from "../hooks/useAuth";

function ProtectedRoute() {
  const { user, isInitializing } = useAuth();
  if (isInitializing) return <LoadingPage />;
  if (!user) return <Navigate to="/auth" replace />;
  return <Outlet />;
}

export default ProtectedRoute;
