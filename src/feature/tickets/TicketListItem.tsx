import { IoIosDoneAll } from "react-icons/io";
import { LuEye, LuPencil, LuPlus, LuTrash2 } from "react-icons/lu";
import { Link } from "react-router";
import DangerButton from "../../components/buttons/DangerButton";
import PrimaryButton from "../../components/buttons/PrimaryButton";
import RegularButton from "../../components/buttons/RegularButton";
import Panel from "../../components/Panel";
import {
  PRIORITY_DOT,
  STATUS_DOT,
  ticketPriorities,
  ticketStatuses,
} from "../../data/Constants";
import type {
  TicketPriorityType,
  TicketStatusType,
} from "../../services/api/database.types";
import type { ResponsableTicket } from "../../types/Types";
import { convertDate2Persian } from "../../utils/Utils";
import Badge from "../common/Badge";

function TicketListItem({ ticket }: { ticket: ResponsableTicket }) {
  const priority: TicketPriorityType | undefined = ticket.priority;
  const status: TicketStatusType | undefined = ticket.status;

  const created = convertDate2Persian(ticket.created_at);
  const updated = convertDate2Persian(ticket.updated_at);
  const resolved = convertDate2Persian(ticket.resolved_at);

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
        <Link to={`${ticket.id}`}>
          <h3
            className="line-clamp-1 text-base font-semibold text-gray-900 dark:text-gray-50 transition-colors duration-200 hover:text-sky-500"
            title={ticket.title}
          >
            {ticket.title || "Untitled ticket"}
          </h3>
        </Link>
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
          <Link to={ticket.id} className="flex">
            <RegularButton className="text-base! p-1!">
              <LuEye />
            </RegularButton>
          </Link>
          <Link to={`${ticket.id}/edit`} className="flex">
            <PrimaryButton className="text-base! p-1!">
              <LuPencil />
            </PrimaryButton>
          </Link>
          <DangerButton className="text-base! p-1!">
            <LuTrash2 />
          </DangerButton>
        </div>
      </footer>
    </Panel>
  );
}

export default TicketListItem;
