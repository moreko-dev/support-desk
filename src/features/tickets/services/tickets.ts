import type {
  CommentAuthorType,
  TicketPriorityType,
  TicketStatusType,
} from "../../../lib/supabase/database.types";
import { supabase } from "../../../lib/supabase/supabaseClient";
import type {
  PostableTicket,
  ResponsableTicket,
  SortableTicketKeys,
} from "../../../types/api.types";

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
  const { data, error } = await supabase.rpc("create_ticket_with_activity", {
    p_payload: payload,
  });
  if (error) throw error;
  return data[0] as ResponsableTicket;
}

export async function createTicketWithComment(
  ticket: PostableTicket,
  description: string,
  author: CommentAuthorType,
): Promise<ResponsableTicket> {
  const { data, error } = await supabase.rpc("create_ticket_with_activity", {
    p_payload: ticket,
    p_description: description,
    p_author: author,
  });
  if (error) throw error;
  const newTicket = await getTicketById(data[0].id);
  if (!newTicket) throw new Error("Ticket not found!");
  return newTicket;
}

export async function updateTicket(
  id: string,
  payload: Partial<PostableTicket>,
): Promise<ResponsableTicket> {
  const { error } = await supabase.rpc("update_ticket_with_activities", {
    p_id: id,
    p_payload: payload,
  });
  if (error) throw error;
  const updatedTicket = await getTicketById(id);
  if (!updatedTicket) {
    throw new Error("Ticket not found!");
  }
  return updatedTicket;
}

export async function deleteTicket(id: string) {
  const { error } = await supabase.from("tickets").delete().eq("id", id);
  if (error) throw error;
}
