import { useMutation, useQueryClient } from "@tanstack/react-query";
import { activityQueryKeys } from "../data/QueryKeys";
import { updateTicketActivities } from "../services/api/ticketActivities";
import type { PostableTicketActivity } from "../types/Types";

type UpdateActivityVariables = {
  id: string;
  payload: Partial<PostableTicketActivity>;
};

function useUpdateActivity() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }: UpdateActivityVariables) =>
      updateTicketActivities(id, payload),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: activityQueryKeys.all,
      });
      queryClient.invalidateQueries({
        queryKey: activityQueryKeys.single(variables.id),
      });
    },
  });
}

export default useUpdateActivity;
