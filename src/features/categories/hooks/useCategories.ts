import { useQuery } from "@tanstack/react-query";
import { categoryQueryKeys } from "../queryKeys";
import { getCategories, type GetCategoriesProps } from "../services/categories";

function useCategories(filters: GetCategoriesProps) {
  return useQuery({
    queryKey: categoryQueryKeys.withFilter(filters),
    queryFn: () => getCategories(filters),
  });
}

export default useCategories;
