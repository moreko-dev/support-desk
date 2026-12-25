import { useMutation } from "@tanstack/react-query";
import { uploadAttachment } from "../services/storage";

function useUploadAttachment() {
  return useMutation({
    mutationFn: ({ file, path }: { file: File; path: string }) =>
      uploadAttachment(file, path),
  });
}

export default useUploadAttachment;
