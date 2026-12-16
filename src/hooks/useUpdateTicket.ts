import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateTicket } from "../services/api/tickets";
import type { PostableTicket } from "../types/Types";

type UpdateTicketVariables = {
  id: string;
  payload: Partial<PostableTicket>;
};

function useUpdateTicket() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }: UpdateTicketVariables) =>
      updateTicket(id, payload),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["tickets"],
      });
      queryClient.invalidateQueries({
        queryKey: ["ticket", variables.id],
      });
    },
  });
}

export default useUpdateTicket;
