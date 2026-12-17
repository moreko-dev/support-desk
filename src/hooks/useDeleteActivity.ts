import { useMutation, useQueryClient } from "@tanstack/react-query";
import { activityQueryKeys } from "../data/QueryKeys";
import { deleteTicketActivities } from "../services/api/ticketActivities";

function useDeleteActivity() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteTicketActivities,
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({
        queryKey: activityQueryKeys.all,
      });
      queryClient.removeQueries({
        queryKey: activityQueryKeys.single(id),
      });
    },
  });
}

export default useDeleteActivity;
