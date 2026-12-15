import { supabase } from "../../lib/supabaseClient";
import type { PostableTicket, ResponsableTicket } from "../../types/Types";

const selectQuery = `*, customer:customers (id, name, email, phone, created_at), category:categories (id, name, description, created_at)`;

export async function getTickets(): Promise<ResponsableTicket[] | null> {
  const { data, error } = await supabase
    .from("tickets")
    .select(selectQuery)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data;
}

export async function getTicketById(
  id: string,
): Promise<ResponsableTicket | null> {
  const { data, error } = await supabase
    .from("tickets")
    .select(selectQuery)
    .eq("id", id)
    .single();
  if (error) throw error;
  return data;
}

export async function createTicket(
  payload: PostableTicket,
): Promise<ResponsableTicket> {
  const { data, error } = await supabase
    .from("tickets")
    .insert(payload)
    .select(selectQuery)
    .single();
  if (error) throw error;
  return data;
}

export async function updateTicket(
  id: string,
  payload: Partial<PostableTicket>,
): Promise<ResponsableTicket> {
  const { data, error } = await supabase
    .from("tickets")
    .update(payload)
    .eq("id", id)
    .select(selectQuery)
    .single();
  if (error) throw error;
  return data;
}

export async function deleteTicket(id: string) {
  const { error } = await supabase.from("tickets").delete().eq("id", id);
  if (error) throw error;
}
