import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { PostableTicketActivity } from "../../../types/api.types";
import { activityQueryKeys } from "../queryKeys";
import { updateTicketActivities } from "../services/ticketActivities";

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
