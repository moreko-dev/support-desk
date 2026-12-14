import type { SelectOptionType } from "../components/forms/FormSelect";
import { ticketPriorities, ticketStatuses } from "../data/Constants";
import type {
  TicketPriorityType,
  TicketStatusType,
} from "../services/api/database.types";

export function getStatusOptions(): SelectOptionType[] {
  return Object.keys(ticketStatuses).map((s) => ({
    label: ticketStatuses[s as TicketStatusType],
    value: s,
  }));
}

export function getPriorityOptions(): SelectOptionType[] {
  return Object.keys(ticketPriorities).map((p) => ({
    label: ticketPriorities[p as TicketPriorityType],
    value: p,
  }));
}
