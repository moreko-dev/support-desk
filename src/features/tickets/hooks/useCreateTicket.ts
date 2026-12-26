import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { CommentAuthorType } from "../../../lib/supabase/database.types";
import type { PostableTicket } from "../../../types/api.types";
import { ticketsQueryKeys } from "../queryKeys";
import { createTicketWithComment } from "../services/tickets";

type TicketWithCommentInput = {
  ticket: PostableTicket;
  description: string;
  author: CommentAuthorType;
};

function useCreateTicketWithComment() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ ticket, description, author }: TicketWithCommentInput) =>
      createTicketWithComment(ticket, description, author),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ticketsQueryKeys.all,
      });
    },
  });
}

export default useCreateTicketWithComment;
