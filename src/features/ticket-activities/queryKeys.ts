export const activityQueryKeys = {
  single: (id?: string) => ["activity", id] as const,
  all: ["activities"] as const,
};
