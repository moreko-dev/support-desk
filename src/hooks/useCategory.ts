import { useQuery } from "@tanstack/react-query";
import { categoryQueryKeys } from "../data/QueryKeys";
import { getCategoryById } from "../services/api/categories";

function useCategory(id?: string) {
  return useQuery({
    queryKey: categoryQueryKeys.single(id),
    queryFn: () => getCategoryById(id),
    enabled: !!id,
  });
}

export default useCategory;
