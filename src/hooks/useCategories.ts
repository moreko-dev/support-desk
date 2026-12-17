import { useQuery } from "@tanstack/react-query";
import { getCategories } from "../services/api/categories";
import { categoryQueryKeys } from "../data/QueryKeys";

function useCategories() {
  return useQuery({
    queryKey: categoryQueryKeys.all,
    queryFn: getCategories,
  });
}

export default useCategories;
