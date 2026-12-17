import { useQuery } from "@tanstack/react-query";
import { commentQueryKeys, ticketsQueryKeys } from "../data/QueryKeys";
import {
  getCommentById,
  getCommentsByTicketId,
} from "../services/api/comments";

function useComment(id: string) {
  return useQuery({
    queryKey: commentQueryKeys.single(id),
    queryFn: () => getCommentById(id),
    enabled: !!id,
  });
}

export function useCommentByTicketId(ticketId: string) {
  return useQuery({
    queryKey: ticketsQueryKeys.comment(ticketId),
    queryFn: () => getCommentsByTicketId(ticketId),
    enabled: !!ticketId,
  });
}

export default useComment;
