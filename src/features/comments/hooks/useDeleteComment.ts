import { useMutation, useQueryClient } from "@tanstack/react-query";
import { commentQueryKeys } from "../queryKeys";
import { deleteComment } from "../services/comments";

function useDeleteComment() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteComment,
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({
        queryKey: commentQueryKeys.all,
      });
      queryClient.removeQueries({
        queryKey: commentQueryKeys.single(id),
      });
    },
  });
}

export default useDeleteComment;
