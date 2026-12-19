export const categoryQueryKeys = {
  single: (id?: string) => ["category", id] as const,
  all: ["categories"] as const,
};
