import { useQuery } from "@tanstack/react-query";
import { attachmentsQueryKeys } from "../queryKeys";
import { getAttachmentSignedUrl } from "../services/storage";

function useAttachmentSignedUrl(path: string) {
  return useQuery({
    queryKey: attachmentsQueryKeys.signedUrl(path),
    queryFn: () => getAttachmentSignedUrl(path),
    enabled: !!path,
    staleTime: 1000 * 60 * 50,
    gcTime: 1000 * 60 * 60,
  });
}

export default useAttachmentSignedUrl;
