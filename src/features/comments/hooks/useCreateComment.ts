import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ticketsQueryKeys } from "../../tickets/queryKeys";
import { commentQueryKeys } from "../queryKeys";
import { createComment } from "../services/comments";

function useCreateComment(ticketId?: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createComment,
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
