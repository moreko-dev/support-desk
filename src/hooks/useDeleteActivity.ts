import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteTicketActivities } from "../services/api/ticketActivities";

function useDeleteActivity() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteTicketActivities,
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({
        queryKey: ["activities"],
      });
      queryClient.removeQueries({
        queryKey: ["activity", id],
      });
    },
  });
}

export default useDeleteActivity;
