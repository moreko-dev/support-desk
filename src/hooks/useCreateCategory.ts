import { useMutation, useQueryClient } from "@tanstack/react-query";
import { categoryQueryKeys } from "../data/QueryKeys";
import { createCategory } from "../services/api/categories";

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
