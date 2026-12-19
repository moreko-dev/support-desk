import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { PostableComment } from "../../../types/api.types";
import { commentQueryKeys } from "../queryKeys";
import { updateComment } from "../services/comments";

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
