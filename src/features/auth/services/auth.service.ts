import {
  AuthError,
  type AuthTokenResponsePassword,
  type User,
  type UserResponse,
} from "@supabase/supabase-js";
import { supabase } from "../../../lib/supabase/supabaseClient";

export async function signIn(
  email: string,
  password: string,
): Promise<AuthTokenResponsePassword> {
  const result = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  return result;
}

export async function signOut(): Promise<{
  error: AuthError | null;
}> {
  const result = await supabase.auth.signOut();
  return result;
}

export async function getUser(): Promise<UserResponse> {
  const result = await supabase.auth.getUser();
  return result;
}

export function listenToAuthChanges(callback: (user: User | null) => void) {
  const {
    data: { subscription },
  } = supabase.auth.onAuthStateChange((_, session) =>
    callback(session?.user ?? null),
  );

  return () => subscription.unsubscribe();
}
