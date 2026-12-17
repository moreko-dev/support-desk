import { useQuery } from "@tanstack/react-query";
import { commentQueryKeys } from "../data/QueryKeys";
import { getComments } from "../services/api/comments";

function useComments() {
  return useQuery({
    queryKey: commentQueryKeys.all,
    queryFn: getComments,
  });
}

export default useComments;
