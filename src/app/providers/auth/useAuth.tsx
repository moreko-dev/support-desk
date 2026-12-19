import { useContext } from "react";
import AuthContext from "./AuthContext";

function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("Use useAuth() in AuthProvider.");
  return ctx;
}

export default useAuth;
