import { useMutation, useQueryClient } from "@tanstack/react-query";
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
        queryKey: ["comments"],
      });
      queryClient.invalidateQueries({
        queryKey: ["comment", variables.id],
      });
    },
  });
}

export default useUpdateComment;
