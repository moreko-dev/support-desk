import { useQuery } from "@tanstack/react-query";
import {
  getCommentById,
  getCommentsByTicketId,
} from "../services/api/comments";

function useComment(id: string) {
  return useQuery({
    queryKey: ["comment", id],
    queryFn: () => getCommentById(id),
    enabled: !!id,
  });
}

export function useCommentByTicketId(ticketId: string) {
  return useQuery({
    queryKey: ["ticket_comments", ticketId],
    queryFn: () => getCommentsByTicketId(ticketId),
    enabled: !!ticketId,
  });
}

export default useComment;
