import type { GetTicketsProps } from "../tickets/services/tickets";

export const categoryQueryKeys = {
  withFilter: (filter: GetTicketsProps) => ["categories", filter],
  single: (id?: string) => ["category", id] as const,
  all: ["categories"] as const,
};
