import { useMutation, useQueryClient } from "@tanstack/react-query";
import { commentQueryKeys, ticketsQueryKeys } from "../data/QueryKeys";
import { createComment } from "../services/api/comments";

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
