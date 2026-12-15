import { supabase } from "../../lib/supabaseClient";
import type { Database } from "./database.types";

type CommentTable = Database["public"]["Tables"]["comments"];
type CommentInsert = CommentTable["Insert"];
type CommentUpdate = CommentTable["Update"];
export type Comments = CommentInsert;

export async function getComments() {
  const { data, error } = await supabase
    .from("comments")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data;
}

export async function getCommentById(id: string) {
  const { data, error } = await supabase
    .from("comments")
    .select("*")
    .eq("id", id)
    .single();
  if (error) throw error;
  return data;
}

export async function createComment(payload: CommentInsert) {
  const { data, error } = await supabase
    .from("comments")
    .insert(payload)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function updateComment(id: string, payload: CommentUpdate) {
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
