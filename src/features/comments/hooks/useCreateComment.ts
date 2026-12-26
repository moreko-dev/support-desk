import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { PostableComment } from "../../../types/api.types";
import { createAttachment } from "../../attachments/services/attachments";
import { uploadAttachment } from "../../attachments/services/storage";
import { ticketsQueryKeys } from "../../tickets/queryKeys";
import { commentQueryKeys } from "../queryKeys";
import { createComment } from "../services/comments";

// function useCreateComment(ticketId?: string) {
//   const queryClient = useQueryClient();
//   return useMutation({
//     mutationFn: createComment,
//     onSuccess: () => {
//       queryClient.invalidateQueries({
//         queryKey: commentQueryKeys.all,
//       });
//       if (ticketId) {
//         queryClient.invalidateQueries({
//           queryKey: ticketsQueryKeys.comment(ticketId),
//         });
//       }
//     },
//   });
// }

function useCreateComment(files: File[] = [], ticketId?: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (commentPayload: PostableComment) => {
      const { id } = await createComment(commentPayload);
      for (const file of files) {
        const path = `/tickets/${ticketId}/${crypto.randomUUID()}-${file.name}`;
        await uploadAttachment(file, path);
        await createAttachment({
          comment_id: id,
          file_name: file.name,
          file_path: path,
          file_size: file.size,
          mime_type: file.type,
          ticket_id: ticketId!,
          uploaded_by: import.meta.env.VITE_ADMIN_UUID,
        });
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: commentQueryKeys.all,
      });
      if (ticketId) {
        queryClient.invalidateQueries({
          queryKey: ticketsQueryKeys.comment(ticketId),
        });
      }
    },
  });
}

export default useCreateComment;
