import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { PostableComment } from "../../../types/api.types";
import { ticketsQueryKeys } from "../../tickets/queryKeys";
import { commentQueryKeys } from "../queryKeys";
import { createCommentWithAttachments } from "../services/comments";

function useCreateComment(files: File[] = [], ticketId?: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (commentPayload: PostableComment) =>
      createCommentWithAttachments(commentPayload, files),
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
