import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteCategory } from "../services/api/categories";

function useDeletetCategory() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteCategory,
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({
        queryKey: ["categories"],
      });
      queryClient.removeQueries({
        queryKey: ["category", id],
      });
    },
  });
}

export default useDeletetCategory;
