import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createTicket } from "../services/api/tickets";

function useCreateTicket() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createTicket,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["tickets"],
      });
    },
  });
}

export default useCreateTicket;
