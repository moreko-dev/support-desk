import { useQuery } from "@tanstack/react-query";
import { categoryQueryKeys } from "../queryKeys";
import { getCategoryById } from "../services/categories";

function useCategory(id?: string) {
  return useQuery({
    queryKey: categoryQueryKeys.single(id),
    queryFn: () => getCategoryById(id),
    enabled: !!id,
  });
}

export default useCategory;
