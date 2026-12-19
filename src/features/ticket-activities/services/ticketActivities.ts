import { supabase } from "../../../lib/supabase/supabaseClient";
import type {
  PostableTicketActivity,
  TicketActivity,
} from "../../../types/api.types";

export async function getTicketActivities(): Promise<TicketActivity[] | null> {
  const { data, error } = await supabase
    .from("ticket_activities")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data;
}

export async function getTicketActivitiesById(
  id: string,
): Promise<TicketActivity | null> {
  const { data, error } = await supabase
    .from("ticket_activities")
    .select("*")
    .eq("id", id)
    .single();
  if (error) throw error;
  return data;
}

export async function getTicketActivitiesByTicketId(
  ticketId: string,
): Promise<TicketActivity[] | null> {
  const { data, error } = await supabase
    .from("ticket_activities")
    .select("*")
    .eq("ticket_id", ticketId)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data;
}

export async function createTicketActivities(
  payload: PostableTicketActivity,
): Promise<TicketActivity> {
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
  payload: Partial<PostableTicketActivity>,
): Promise<TicketActivity> {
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
