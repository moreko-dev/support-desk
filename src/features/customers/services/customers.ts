import { supabase } from "../../../lib/supabase/supabaseClient";
import type { Customer, PostableCustomer } from "../../../types/api.types";

export async function getCustomers(): Promise<Customer[] | null> {
  const { data, error } = await supabase
    .from("customers")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data;
}

export async function getCustomerById(id?: string): Promise<Customer | null> {
  if (!id) return null;
  const { data, error } = await supabase
    .from("customers")
    .select("*")
    .eq("id", id)
    .single();
  if (error) throw error;
  return data;
}

export async function createCustomer(
  payload: PostableCustomer,
): Promise<Customer> {
  const { data, error } = await supabase
    .from("customers")
    .insert(payload)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function updateCustomer(
  id: string,
  payload: Partial<PostableCustomer>,
): Promise<Customer> {
  const { data, error } = await supabase
    .from("customers")
    .update(payload)
    .eq("id", id)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function deleteCustomer(id: string) {
  const { error } = await supabase.from("customers").delete().eq("id", id);
  if (error) throw error;
}
