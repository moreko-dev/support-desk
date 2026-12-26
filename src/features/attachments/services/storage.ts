import { supabase } from "../../../lib/supabase/supabaseClient";
import type { UploadedFileResponseType } from "../../../types/api.types";

const BUCKET_NAME = "attachments";

export async function uploadAttachment(
  file: File,
  path: string,
): Promise<UploadedFileResponseType | null> {
  const { data, error } = await supabase.storage
    .from(BUCKET_NAME)
    .upload(path, file, {
      cacheControl: "3600",
      upsert: false,
    });
  if (error) throw error;
  return data;
}

export async function getAttachmentSignedUrl(path: string): Promise<string> {
  const { data, error } = await supabase.storage
    .from(BUCKET_NAME)
    .createSignedUrl(path, 60 * 60);
  if (error) throw error;
  return data.signedUrl;
}

export async function removeAttachment(path: string) {
  const { data, error } = await supabase.storage
    .from(BUCKET_NAME)
    .remove([path]);
  if (error) throw error;
  return data;
}
