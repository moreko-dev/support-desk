import { supabase } from "../../lib/supabaseClient";
import type { Database } from "./database.types";

type CustomerTable = Database["public"]["Tables"]["customers"];
type CustomerInsert = CustomerTable["Insert"];
type CustomerUpdate = CustomerTable["Update"];
export type Customer = CustomerInsert;

export async function getCustomers() {
  const { data, error } = await supabase
    .from("customers")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data;
}

export async function getCustomerById(id: string) {
  const { data, error } = await supabase
    .from("customers")
    .select("*")
    .eq("id", id)
    .single();
  if (error) throw error;
  return data;
}

export async function createCustomer(payload: CustomerInsert) {
  const { data, error } = await supabase
    .from("customers")
    .insert(payload)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function updateCustomer(id: string, payload: CustomerUpdate) {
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
