import { useMutation, useQueryClient } from "@tanstack/react-query";
import { commentQueryKeys } from "../data/QueryKeys";
import { deleteComment } from "../services/api/comments";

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
