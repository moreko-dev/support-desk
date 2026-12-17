import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createComment } from "../services/api/comments";

function useCreateComment(ticketId?: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createComment,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["comments"],
      });
      if (ticketId) {
        queryClient.invalidateQueries({
          queryKey: ["ticket_comments", ticketId],
        });
      }
    },
  });
}

export default useCreateComment;
