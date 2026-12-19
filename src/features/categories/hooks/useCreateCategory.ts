import { useMutation, useQueryClient } from "@tanstack/react-query";
import { categoryQueryKeys } from "../queryKeys";
import { createCategory } from "../services/categories";

function useCreateCategory() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createCategory,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: categoryQueryKeys.all });
    },
  });
}

export default useCreateCategory;
