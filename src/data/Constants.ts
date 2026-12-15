import type {
  TicketPriorityType,
  TicketStatusType,
} from "../services/api/database.types";

export const ticketStatuses: Record<TicketStatusType, string> = {
  open: "باز",
  pending: "در انتظار",
  resolved: "حل شده",
};
export const ticketPriorities: Record<TicketPriorityType, string> = {
  low: "پایین",
  medium: "متوسط",
  high: "بالا",
};
