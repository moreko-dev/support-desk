import { useQuery } from "@tanstack/react-query";
import { getCategories } from "../services/api/categories";

function useCategories() {
  return useQuery({
    queryKey: ["categories"],
    queryFn: getCategories,
  });
}

export default useCategories;
