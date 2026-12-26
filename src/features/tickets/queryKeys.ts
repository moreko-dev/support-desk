import type { GetTicketsProps } from "./services/tickets";

export const ticketsQueryKeys = {
  withFilter: (filter: GetTicketsProps) => ["tickets", filter] as const,
  single: (id?: string) => ["ticket", id] as const,
  all: ["tickets"] as const,
  activity: (ticketId?: string) => ["ticket_activity_log", ticketId] as const,
  comment: (tickerId?: string) => ["ticket_comments", tickerId] as const,
};
