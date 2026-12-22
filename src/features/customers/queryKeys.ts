import type { GetCustomerProps } from "./services/customers";

export const customerQueryKeys = {
  withFilter: (filters: GetCustomerProps) => ["customers", filters],
  single: (id?: string) => ["customer", id] as const,
  all: ["customers"] as const,
};
