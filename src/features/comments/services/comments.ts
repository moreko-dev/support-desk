import { supabase } from "../../../lib/supabase/supabaseClient";
import type {
  Comment,
  PostableComment,
  ResponsableComment,
} from "../../../types/api.types";

const selectQuery = `*, attachments (*)`;

export async function getComments(): Promise<ResponsableComment[] | null> {
  const { data, error } = await supabase
    .from("comments")
    .select(selectQuery)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data;
}

export async function getCommentById(
  id: string,
): Promise<ResponsableComment | null> {
  const { data, error } = await supabase
    .from("comments")
    .select(selectQuery)
    .eq("id", id)
    .single();
  if (error) throw error;
  return data;
}

export async function getCommentsByTicketId(
  ticketId: string,
): Promise<ResponsableComment[] | null> {
  const { data, error } = await supabase
    .from("comments")
    .select(selectQuery)
    .eq("ticket_id", ticketId)
    .order("created_at", { ascending: true });
  if (error) throw error;
  return data;
}

export async function createComment(
  payload: PostableComment,
): Promise<Comment> {
  const { data, error } = await supabase
    .from("comments")
    .insert(payload)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function updateComment(
  id: string,
  payload: Partial<PostableComment>,
): Promise<Comment> {
  const { data, error } = await supabase
    .from("comments")
    .update(payload)
    .eq("id", id)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function deleteComment(id: string) {
  const { error } = await supabase.from("comments").delete().eq("id", id);
  if (error) throw error;
}
