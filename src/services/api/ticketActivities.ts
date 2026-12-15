import { supabase } from "../../lib/supabaseClient";
import type { Database } from "./database.types";

type TicketActivitiesTable = Database["public"]["Tables"]["ticket_activities"];
type TicketActivitiesInsert = TicketActivitiesTable["Insert"];
type TicketActivitiesUpdate = TicketActivitiesTable["Update"];
export type TicketActivities = TicketActivitiesInsert;

export async function getTicketActivities() {
  const { data, error } = await supabase
    .from("ticket_activities")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data;
}

export async function getTicketActivitiesById(id: string) {
  const { data, error } = await supabase
    .from("ticket_activities")
    .select("*")
    .eq("id", id)
    .single();
  if (error) throw error;
  return data;
}

export async function createTicketActivities(payload: TicketActivitiesInsert) {
  const { data, error } = await supabase
    .from("ticket_activities")
    .insert(payload)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function updateTicketActivities(
  id: string,
  payload: TicketActivitiesUpdate,
) {
  const { data, error } = await supabase
    .from("ticket_activities")
    .update(payload)
    .eq("id", id)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function deleteTicketActivities(id: string) {
  const { error } = await supabase
    .from("ticket_activities")
    .delete()
    .eq("id", id);
  if (error) throw error;
}
