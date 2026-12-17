import { useMutation, useQueryClient } from "@tanstack/react-query";
import { activityQueryKeys } from "../data/QueryKeys";
import { createTicketActivities } from "../services/api/ticketActivities";

function useCreateActivity() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createTicketActivities,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: activityQueryKeys.all,
      });
    },
  });
}

export default useCreateActivity;
