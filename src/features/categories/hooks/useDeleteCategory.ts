import { useMutation, useQueryClient } from "@tanstack/react-query";
import { categoryQueryKeys } from "../queryKeys";
import { deleteCategory } from "../services/categories";

function useDeletetCategory() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteCategory,
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({
        queryKey: categoryQueryKeys.all,
      });
      queryClient.removeQueries({
        queryKey: categoryQueryKeys.single(id),
      });
    },
  });
}

export default useDeletetCategory;
