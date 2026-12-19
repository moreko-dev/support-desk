import { type User } from "@supabase/supabase-js";
import { createContext } from "react";

interface AuthContextType {
  user: User | null;
  isInitializing: boolean;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export default AuthContext;
