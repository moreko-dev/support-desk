import type {
  TicketPriorityType,
  TicketStatusType,
} from "../../../lib/supabase/database.types";
import { supabase } from "../../../lib/supabase/supabaseClient";
import type {
  PostableTicket,
  ResponsableTicket,
  SortableTicketKeys,
} from "../../../types/api.types";
import { createTicketActivities } from "../../ticket-activities/services/ticketActivities";

export type GetTicketsProps = {
  search?: string;
  category_id?: string;
  customer_id?: string;
  priority?: TicketPriorityType;
  status?: TicketStatusType;
  sortBy?: SortableTicketKeys;
  ascending?: boolean;
  page?: number;
  pageCount?: number;
};

const selectQuery = `*, customer:customers (id, name, email, phone, created_at), category:categories (id, name, description, created_at)`;
const PAGE_COUNT = 10;

export async function getTickets({
  search,
  category_id,
  customer_id,
  priority,
  status,
  sortBy = "created_at",
  ascending = false,
  page = 1,
  pageCount = PAGE_COUNT,
}: GetTicketsProps): Promise<{
  data: ResponsableTicket[];
  totalCount: number | null;
  totalPages: number | null;
  currentPage: number | null;
} | null> {
  const from = (page - 1) * pageCount;
  const to = from + pageCount - 1;

  let query = supabase.from("tickets").select(selectQuery, { count: "exact" });

  if (search) query = query.ilike("title", `%${search}%`);
  if (category_id) query = query.eq("category_id", category_id);
  if (customer_id) query = query.eq("customer_id", customer_id);
  if (priority) query = query.eq("priority", priority);
  if (status) query = query.eq("status", status);
  if (sortBy) query = query.order(sortBy, { ascending });
  query = query.range(from, to);

  const { data, error, count } = await query;
  if (error) throw error;
  return {
    data,
    totalCount: count,
    totalPages: count ? Math.ceil(count / pageCount) : null,
    currentPage: page,
  };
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
