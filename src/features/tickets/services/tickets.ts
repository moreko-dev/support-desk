import { supabase } from "../../../lib/supabase/supabaseClient";
import type {
  PostableTicket,
  ResponsableTicket,
} from "../../../types/api.types";
import { createTicketActivities } from "../../ticket-activities/services/ticketActivities";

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
  id?: string,
): Promise<ResponsableTicket | null> {
  if (!id) return null;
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
  // Create log
  await createTicketActivities({
    action: "created",
    new_value: null,
    old_value: null,
    ticket_id: data.id,
  });
  return data;
}

export async function updateTicket(
  id: string,
  payload: Partial<PostableTicket>,
): Promise<ResponsableTicket> {
  const oldTicket = await getTicketById(id);
  if (!oldTicket) throw new Error("Ticket not found!");
  const { data, error } = await supabase
    .from("tickets")
    .update({
      ...payload,
      ...(payload.status === "resolved"
        ? {
            resolved_at: new Date().toISOString(),
          }
        : { resolved_at: null }),
    })
    .eq("id", id)
    .select(selectQuery)
    .single();
  if (error) throw error;
  if (oldTicket.status !== data.status) {
    if (oldTicket.status === "resolved" && data.status === "open") {
      await createTicketActivities({
        action: "reopened",
        new_value: data.status,
        old_value: oldTicket.status,
        ticket_id: data.id,
      });
    } else {
      await createTicketActivities({
        action: "status_changed",
        new_value: data.status,
        old_value: oldTicket.status,
        ticket_id: data.id,
      });
    }
  }
  if (oldTicket.priority !== data.priority) {
    await createTicketActivities({
      action: "priority_changed",
      new_value: data.priority,
      old_value: oldTicket.priority,
      ticket_id: data.id,
    });
  }
  if (oldTicket.category_id !== data.category_id) {
    await createTicketActivities({
      action: "category_changed",
      new_value: data.category ? data.category.name : null,
      old_value: oldTicket.category ? oldTicket.category.name : null,
      ticket_id: data.id,
    });
  }
  return data;
}

export async function deleteTicket(id: string) {
  const { error } = await supabase.from("tickets").delete().eq("id", id);
  if (error) throw error;
}
