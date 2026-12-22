import type { GetTicketsProps } from "../tickets/services/tickets";

export const categoryQueryKeys = {
  withFilter: (filter: GetTicketsProps) => ["tickets", filter],
  single: (id?: string) => ["category", id] as const,
  all: ["categories"] as const,
};
