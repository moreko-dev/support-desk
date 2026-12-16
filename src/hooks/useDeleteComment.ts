import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteComment } from "../services/api/comments";

function useDeleteComment() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteComment,
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({
        queryKey: ["comments"],
      });
      queryClient.removeQueries({
        queryKey: ["comment", id],
      });
    },
  });
}

export default useDeleteComment;
