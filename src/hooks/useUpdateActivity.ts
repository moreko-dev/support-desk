import { useMutation, useQueryClient } from "@tanstack/react-query";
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
        queryKey: ["activities"],
      });
      queryClient.invalidateQueries({
        queryKey: ["activity", variables.id],
      });
    },
  });
}

export default useUpdateActivity;
