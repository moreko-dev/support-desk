import { useMutation } from "@tanstack/react-query";
import { deleteAttachment } from "../services/attachments";
import { removeAttachment } from "../services/storage";

function useRemoveAttachment() {
  return useMutation({
    mutationFn: async (path: string) => {
      await removeAttachment(path);
      await deleteAttachment(path);
    },
  });
}

export default useRemoveAttachment;
