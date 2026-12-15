import { IoIosDoneAll } from "react-icons/io";
import { LuEye, LuPencil, LuPlus, LuTrash2 } from "react-icons/lu";
import DangerButton from "../../components/buttons/DangerButton";
import PrimaryButton from "../../components/buttons/PrimaryButton";
import RegularButton from "../../components/buttons/RegularButton";
import Panel from "../../components/Panel";
import { ticketPriorities, ticketStatuses } from "../../data/Constants";
import type {
  TicketPriorityType,
  TicketStatusType,
} from "../../services/api/database.types";
import type { Ticket } from "../../services/api/tickets";

const PRIORITY_DOT: Record<string, string> = {
  low: "bg-gray-400",
  medium: "bg-amber-500",
  high: "bg-orange-500",
};

const STATUS_DOT: Record<string, string> = {
  open: "bg-blue-500",
  pending: "bg-amber-500",
  resolved: "bg-green-500",
};

const formatDate = (value?: string | null) => {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? null
    : date.toLocaleDateString("fa-IR-u-ca-persian", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
};

function Badge({ label, dot }: { label: string; dot: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-gray-50 px-2.5 py-0.5 text-xs font-medium text-gray-700 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200">
      <span className={`h-1.5 w-1.5 rounded-full ${dot}`} />
      {label}
    </span>
  );
}

function TicketListItem({ ticket }: { ticket: Ticket }) {
  const priority: TicketPriorityType | undefined = ticket.priority;
  const status: TicketStatusType | undefined = ticket.status;

  const created = formatDate(ticket.created_at);
  const updated = formatDate(ticket.updated_at);
  const resolved = formatDate(ticket.resolved_at);

  return (
    <Panel className="flex h-full flex-col" hoverable>
      <header className="flex flex-wrap items-center gap-2">
        {ticket.ticket_number != null && (
          <span className="font-mono text-xs font-medium text-gray-500 dark:text-gray-400">
            #{ticket.ticket_number}
          </span>
        )}
        {status && (
          <Badge
            label={ticketStatuses[status]}
            dot={STATUS_DOT[status.toLowerCase()] ?? "bg-gray-400"}
          />
        )}
        {priority && (
          <Badge
            label={ticketPriorities[priority]}
            dot={PRIORITY_DOT[priority.toLowerCase()] ?? "bg-gray-400"}
          />
        )}
      </header>

      <div className="mt-3 min-w-0 flex-1">
        <h3
          className="line-clamp-1 text-base font-semibold text-gray-900 dark:text-gray-50"
          title={ticket.title}
        >
          {ticket.title || "Untitled ticket"}
        </h3>
        {ticket.description && (
          <p className="mt-1 line-clamp-3 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
            {ticket.description}
          </p>
        )}
      </div>

      <footer className="mt-4 flex flex-col gap-3 border-t border-gray-100 pt-3 dark:border-gray-800">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-500 dark:text-gray-400">
          {created && (
            <span className="inline-flex items-center gap-1">
              <LuPlus />
              {created}
            </span>
          )}
          {resolved ? (
            <span className="inline-flex items-center gap-1">
              <IoIosDoneAll /> {resolved}
            </span>
          ) : (
            updated && (
              <span className="inline-flex items-center gap-1">
                <LuPencil />
                {updated}
              </span>
            )
          )}
        </div>

        <div className="flex items-center justify-end gap-2">
          <RegularButton className="text-base!">
            <LuEye />
          </RegularButton>

          <PrimaryButton className="text-base!">
            <LuPencil />
          </PrimaryButton>
          <DangerButton className="text-base!">
            <LuTrash2 />
          </DangerButton>
        </div>
      </footer>
    </Panel>
  );
}

export default TicketListItem;
