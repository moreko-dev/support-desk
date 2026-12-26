import { supabase } from "../../../lib/supabase/supabaseClient";
import type {
  Comment,
  PostableAttachment,
  PostableComment,
  ResponsableComment,
} from "../../../types/api.types";
import {
  removeAttachment,
  uploadAttachment,
} from "../../attachments/services/storage";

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

export async function createCommentWithAttachments(
  commentPayload: PostableComment,
  files: File[] = [],
): Promise<Comment> {
  const uploadedPaths: string[] = [];
  try {
    const attachments = [];
    for (const file of files) {
      const path = `/tickets/${commentPayload.ticket_id}/${crypto.randomUUID()}-${file.name}`;
      await uploadAttachment(file, path);
      uploadedPaths.push(path);
      attachments.push({
        file_name: file.name,
        file_path: path,
        file_size: file.size,
        mime_type: file.type,
        ticket_id: commentPayload.ticket_id,
        uploaded_by: import.meta.env.VITE_ADMIN_UUID,
      });
    }
    return await createCommentWithAttachmentsRPC(commentPayload, attachments);
  } catch (error) {
    if (uploadedPaths.length > 0) {
      uploadedPaths.forEach(async (path) => await removeAttachment(path));
    }
    throw error;
  }
}

export async function createCommentWithAttachmentsRPC(
  comment: PostableComment,
  attachments: Omit<PostableAttachment, "comment_id">[],
): Promise<Comment> {
  const { data, error } = await supabase.rpc(
    "create_comment_with_attachments",
    {
      p_comment: comment,
      p_attachments: attachments,
    },
  );
  if (error) throw error;
  return data[0];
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
