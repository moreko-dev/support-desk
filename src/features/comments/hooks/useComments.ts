import { useQuery } from "@tanstack/react-query";
import { commentQueryKeys } from "../queryKeys";
import { getComments } from "../services/comments";

function useComments() {
  return useQuery({
    queryKey: commentQueryKeys.all,
    queryFn: getComments,
  });
}

export default useComments;
