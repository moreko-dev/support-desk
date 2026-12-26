import type { GetTicketsProps } from "../tickets/services/tickets";

export const categoryQueryKeys = {
  withFilter: (filter: GetTicketsProps) => ["categories", filter] as const,
  single: (id?: string) => ["category", id] as const,
  all: ["categories"] as const,
};
