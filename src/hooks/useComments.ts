import { useQuery } from "@tanstack/react-query";
import { getComments } from "../services/api/comments";

function useComments() {
  return useQuery({
    queryKey: ["comments"],
    queryFn: getComments,
  });
}

export default useComments;
