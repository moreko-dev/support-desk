export const customerQueryKeys = {
  single: (id?: string) => ["customer", id] as const,
  all: ["customers"] as const,
};
