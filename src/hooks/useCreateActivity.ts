import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createTicketActivities } from "../services/api/ticketActivities";

function useCreateActivity() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createTicketActivities,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["activities"],
      });
    },
  });
}

export default useCreateActivity;
