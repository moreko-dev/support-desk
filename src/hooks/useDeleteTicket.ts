import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteTicket } from "../services/api/tickets";

function useDeleteTicket() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteTicket,
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({
        queryKey: ["tickets"],
      });
      queryClient.removeQueries({
        queryKey: ["ticket", id],
      });
    },
  });
}

export default useDeleteTicket;
