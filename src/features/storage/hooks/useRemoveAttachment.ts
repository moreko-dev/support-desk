import { useMutation } from "@tanstack/react-query";
import { removeAttachment } from "../services/storage";

function useRemoveAttachment() {
  return useMutation({
    mutationFn: (path: string) => removeAttachment(path),
  });
}

export default useRemoveAttachment;
