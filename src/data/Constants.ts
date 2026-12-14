import type {
  TicketPriorityType,
  TicketStatusType,
} from "../services/api/database.types";

export const ticketStatuses: Record<TicketStatusType | "all", string> = {
  all: "همه",
  open: "باز",
  pending: "در انتظار",
  resolved: "حل شده",
};
export const ticketPriorities: Record<TicketPriorityType | "all", string> = {
  all: "همه",
  low: "پایین",
  medium: "متوسط",
  high: "بالا",
};
