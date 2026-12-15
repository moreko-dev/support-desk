import { LuPencil, LuTrash2 } from "react-icons/lu";
import { Link } from "react-router";
import DangerButton from "../../components/buttons/DangerButton";
import PrimaryButton from "../../components/buttons/PrimaryButton";
import Panel from "../../components/Panel";
import {
  PRIORITY_DOT,
  STATUS_DOT,
  ticketPriorities,
  ticketStatuses,
} from "../../data/Constants";
import type { ResponsableTicket } from "../../types/Types";
import Badge from "../common/Badge";

function TicketHeader({ ticket }: { ticket: ResponsableTicket }) {
  return (
    <Panel className="flex justify-between items-center">
      <div className="flex gap-4 flex-col">
        <h2 className="font-bold text-2xl">{ticket.title}</h2>
        <div className="flex gap-2">
          <Badge
            label={ticketStatuses[ticket.status!]}
            dot={STATUS_DOT[ticket.status!.toLowerCase()] ?? "bg-gray-400"}
          />
          <Badge
            label={ticketPriorities[ticket.priority!]}
            dot={PRIORITY_DOT[ticket.priority!.toLowerCase()] ?? "bg-gray-400"}
          />
        </div>
      </div>
      <div className="flex gap-2 items-center">
        <Link to="edit" className="flex">
          <PrimaryButton className="text-base! flex gap-2 items-center py-1">
            <LuPencil />
            ویرایش
          </PrimaryButton>
        </Link>
        <DangerButton className="text-base! flex gap-2 items-center py-1">
          <LuTrash2 />
          حذف
        </DangerButton>
        <span className="text-gray-700 dark:text-gray-300 ms-2">
          No. #{ticket.ticket_number}
        </span>
      </div>
    </Panel>
  );
}

export default TicketHeader;
