import { supabase } from "../../lib/supabaseClient";
import type { Database } from "./database.types";

type TicketTable = Database["public"]["Tables"]["tickets"];
type TicketInsert = TicketTable["Insert"];
type TicketUpdate = TicketTable["Update"];
export type Ticket = TicketInsert;

export async function getTickets() {
  const { data, error } = await supabase
    .from("tickets")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data;
}

export async function getTicketById(id: string) {
  const { data, error } = await supabase
    .from("tickets")
    .select("*")
    .eq("id", id)
    .single();
  if (error) throw error;
  return data;
}

export async function createTicket(payload: TicketInsert) {
  const { data, error } = await supabase
    .from("tickets")
    .insert(payload)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function updateTicket(id: string, payload: TicketUpdate) {
  const { data, error } = await supabase
    .from("tickets")
    .update(payload)
    .eq("id", id)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function deleteTicket(id: string) {
  const { error } = await supabase.from("tickets").delete().eq("id", id);
  if (error) throw error;
}
