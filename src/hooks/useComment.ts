import { useQuery } from "@tanstack/react-query";
import { getCommentById } from "../services/api/comments";

function useComment(id: string) {
  return useQuery({
    queryKey: ["comment", id],
    queryFn: () => getCommentById(id),
    enabled: !!id,
  });
}

export default useComment;
