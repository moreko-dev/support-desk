import type { User } from "@supabase/supabase-js";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { getAuthErrorMessage } from "../../../lib/supabase/supabaseErrors";

import {
  getUser,
  listenToAuthChanges,
  signOut as signOutService,
} from "../../../features/auth/services/auth.service";
import AuthContext from "./AuthContext";

function AuthProvider({ children }: { children: React.ReactNode }) {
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

export default AuthProvider;
