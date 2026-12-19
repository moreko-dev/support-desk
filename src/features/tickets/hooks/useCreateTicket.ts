import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { CommentAuthorType } from "../../../lib/supabase/database.types";
import type { PostableTicket } from "../../../types/api.types";
import useCreateComment from "../../comments/hooks/useCreateComment";
import { ticketsQueryKeys } from "../queryKeys";
import { createTicket } from "../services/tickets";

type TicketWithCommentInput = {
  ticket: PostableTicket;
  description: string;
  author: CommentAuthorType;
};

function useCreateTicket() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createTicket,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ticketsQueryKeys.all,
      });
    },
  });
}

export function useCreateTicketWithComment() {
  const createTicket = useCreateTicket();
  const createComment = useCreateComment();
  return useMutation({
    mutationFn: async ({
      ticket,
      description,
      author,
    }: TicketWithCommentInput) => {
      const newTicket = await createTicket.mutateAsync(ticket);
      await createComment.mutateAsync({
        ticket_id: newTicket.id,
        author_type: author,
        content: description,
        type: "reply",
      });
      return newTicket;
    },
  });
}

export default useCreateTicket;
