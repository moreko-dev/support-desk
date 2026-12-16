import { useQuery } from "@tanstack/react-query";
import { getCategoryById } from "../services/api/categories";

function useCategory(id: string) {
  return useQuery({
    queryKey: ["category", id],
    queryFn: () => getCategoryById(id),
    enabled: !!id,
  });
}

export default useCategory;
