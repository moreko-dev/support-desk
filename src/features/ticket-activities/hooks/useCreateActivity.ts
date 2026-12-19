import { useMutation, useQueryClient } from "@tanstack/react-query";
import { activityQueryKeys } from "../queryKeys";
import { createTicketActivities } from "../services/ticketActivities";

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
