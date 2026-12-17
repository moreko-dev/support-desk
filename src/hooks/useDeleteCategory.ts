import { useMutation, useQueryClient } from "@tanstack/react-query";
import { categoryQueryKeys } from "../data/QueryKeys";
import { deleteCategory } from "../services/api/categories";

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
