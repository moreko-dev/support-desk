import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ticketsQueryKeys } from "../queryKeys";
import { deleteTicket } from "../services/tickets";

function useDeleteTicket() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteTicket,
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({
        queryKey: ticketsQueryKeys.all,
      });
      queryClient.removeQueries({
        queryKey: ticketsQueryKeys.single(id),
      });
    },
  });
}

export default useDeleteTicket;
