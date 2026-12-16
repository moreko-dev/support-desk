import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createComment } from "../services/api/comments";

function useCreateComment() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createComment,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["comments"],
      });
    },
  });
}

export default useCreateComment;
