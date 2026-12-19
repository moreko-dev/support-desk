import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { PostableTicket } from "../../../types/api.types";
import { ticketsQueryKeys } from "../queryKeys";
import { updateTicket } from "../services/tickets";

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
