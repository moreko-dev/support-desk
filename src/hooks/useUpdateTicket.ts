import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ticketsQueryKeys } from "../data/QueryKeys";
import { updateTicket } from "../services/api/tickets";
import type { PostableTicket } from "../types/Types";

type UpdateTicketVariables = {
  id: string;
  payload: Partial<PostableTicket>;
};

function useUpdateTicket(ticketId?: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }: UpdateTicketVariables) =>
      updateTicket(id, payload),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ticketsQueryKeys.all,
      });
      queryClient.invalidateQueries({
        queryKey: ticketsQueryKeys.single(variables.id),
      });
      if (ticketId) {
        queryClient.invalidateQueries({
          queryKey: ticketsQueryKeys.activity(ticketId),
        });
      }
    },
  });
}

export default useUpdateTicket;
