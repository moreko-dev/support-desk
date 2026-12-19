export const commentQueryKeys = {
  single: (id?: string) => ["comment", id] as const,
  all: ["comments"] as const,
};
