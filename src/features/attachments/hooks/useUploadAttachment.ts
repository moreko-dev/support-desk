import { useMutation } from "@tanstack/react-query";
import { createAttachment } from "../services/attachments";
import { uploadAttachment } from "../services/storage";

function useUploadAttachment() {
  return useMutation({
    mutationFn: async ({
      file,
      ticketId,
      commentId,
    }: {
      file: File;
      ticketId: string;
      commentId: string;
    }) => {
      const path = `/tickets/${ticketId}/${crypto.randomUUID()}-${file.name}`;
      await uploadAttachment(file, path);
      return await createAttachment({
        file_name: file.name,
        file_path: path,
        file_size: file.size,
        mime_type: file.type,
        ticket_id: ticketId,
        uploaded_by: import.meta.env.VITE_ADMIN_UUID,
        comment_id: commentId,
      });
    },
  });
}

export default useUploadAttachment;
