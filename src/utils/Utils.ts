import type { SelectOptionType } from "../components/forms/FormSelect";
import { ticketPriorities, ticketStatuses } from "../data/Constants";
import type {
  TicketPriorityType,
  TicketStatusType,
} from "../services/api/database.types";

export function getStatusOptions(all: boolean = true): SelectOptionType[] {
  const options = Object.keys(ticketStatuses).map((s) => ({
    label: ticketStatuses[s as TicketStatusType],
    value: s,
  }));
  if (all) options.unshift({ label: "همه", value: "all" });
  return options.slice();
}

export function getPriorityOptions(all: boolean = true): SelectOptionType[] {
  const options = Object.keys(ticketPriorities).map((p) => ({
    label: ticketPriorities[p as TicketPriorityType],
    value: p,
  }));
  if (all) options.unshift({ label: "همه", value: "all" });
  return options.slice();
}
