import { supabase } from "../../../lib/supabase/supabaseClient";
import type { Attachment, PostableAttachment } from "../../../types/api.types";

export async function getAttachmentsById(id: string): Promise<Attachment> {
  const { data, error } = await supabase
    .from("attachments")
    .select("*")
    .eq("id", id)
    .single();
  if (error) throw error;
  return data;
}

export async function createAttachment(
  payload: PostableAttachment,
): Promise<Attachment> {
  const { data, error } = await supabase
    .from("attachments")
    .insert(payload)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function deleteAttachment(id: string) {
  const { error } = await supabase.from("attachments").delete().eq("id", id);
  if (error) throw error;
}

export async function deleteAttachmentByPath(path: string) {
  const { error } = await supabase
    .from("attachments")
    .delete()
    .eq("file_path", path);
  if (error) throw error;
}
