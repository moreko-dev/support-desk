import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateCategory } from "../services/api/categories";
import type { PostableCategory } from "../types/Types";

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
        queryKey: ["categories"],
      });
      queryClient.invalidateQueries({
        queryKey: ["category", variables.id],
      });
    },
  });
}

export default useUpdateCategory;
