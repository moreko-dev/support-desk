import { type User } from "@supabase/supabase-js";
import { createContext, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { getAuthErrorMessage } from "../lib/supabaseErrors";
import {
  getUser,
  listenToAuthChanges,
  signOut as signOutService,
} from "../services/api/auth";

interface AuthContextType {
  user: User | null;
  isInitializing: boolean;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isInitializing, setIsinitializing] = useState<boolean>(true);

  useEffect(() => {
    (async () => {
      try {
        const { data, error } = await getUser();
        if (error) throw error;
        setUser(data.user);
      } catch {
        setUser(null);
      } finally {
        setIsinitializing(false);
      }
    })();

    const unsubscribe = listenToAuthChanges((user) => setUser(user));
    return () => unsubscribe();
  }, []);

  const signOut = async () => {
    const { error } = await signOutService();
    if (error) toast.error(getAuthErrorMessage(error));
  };

  return (
    <AuthContext.Provider value={{ user, isInitializing, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export default AuthContext;
