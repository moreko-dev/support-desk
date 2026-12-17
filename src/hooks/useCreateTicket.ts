import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ticketsQueryKeys } from "../data/QueryKeys";
import type { CommentAuthorType } from "../services/api/database.types";
import { createTicket } from "../services/api/tickets";
import type { PostableTicket } from "../types/Types";
import useCreateComment from "./useCreateComment";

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
