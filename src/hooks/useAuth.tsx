import { useContext } from "react";
import AuthContext from "../context/AuthContext";

function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("Use useAuth() in AuthProvider.");
  return ctx;
}

export default useAuth;
