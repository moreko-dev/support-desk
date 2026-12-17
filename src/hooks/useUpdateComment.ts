import { useMutation, useQueryClient } from "@tanstack/react-query";
import { commentQueryKeys } from "../data/QueryKeys";
import { updateComment } from "../services/api/comments";
import type { PostableComment } from "../types/Types";

type UpdateCommentVariables = {
  id: string;
  payload: Partial<PostableComment>;
};

function useUpdateComment() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }: UpdateCommentVariables) =>
      updateComment(id, payload),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: commentQueryKeys.all,
      });
      queryClient.invalidateQueries({
        queryKey: commentQueryKeys.single(variables.id),
      });
    },
  });
}

export default useUpdateComment;
