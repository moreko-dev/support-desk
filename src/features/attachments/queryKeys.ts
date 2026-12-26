export const attachmentsQueryKeys = {
  signedUrl: (path: string) => ["attachment_url", path] as const,
};
