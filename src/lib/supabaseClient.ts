import { createClient } from "@supabase/supabase-js";
import type { Database } from "../services/api/database.types";

const supabaseUrl: string = import.meta.env.VITE_SUPABASE_URL;
const supabasePublishableKey: string = import.meta.env
  .VITE_SUPABASE_PUBLISHABLE_KEY;

export const supabase = createClient<Database>(
  supabaseUrl,
  supabasePublishableKey,
);
