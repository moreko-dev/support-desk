import { useQuery } from "@tanstack/react-query";
import { categoryQueryKeys } from "../queryKeys";
import { getCategories } from "../services/categories";

function useCategories() {
  return useQuery({
    queryKey: categoryQueryKeys.all,
    queryFn: getCategories,
  });
}

export default useCategories;
