import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { PostableCategory } from "../../../types/api.types";
import { categoryQueryKeys } from "../queryKeys";
import { updateCategory } from "../services/categories";

type UpdateCategoryVariables = {
  id: string;
  payload: Partial<PostableCategory>;
};

function useUpdateCategory() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }: UpdateCategoryVariables) =>
      updateCategory(id, payload),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: categoryQueryKeys.all,
      });
      queryClient.invalidateQueries({
        queryKey: categoryQueryKeys.single(variables.id),
      });
    },
  });
}

export default useUpdateCategory;
