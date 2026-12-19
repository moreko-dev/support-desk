import Panel from "../../../components/ui/Panel";
import type { ResponsableTicket } from "../../../types/api.types";
import { convertDate2Persian } from "../../../utils/Utils";
import TicketConversation from "./TicketConversation";

function TicketDescription({ ticket }: { ticket: ResponsableTicket }) {
  return (
    <Panel>
      <p className="border-b border-gray-200 dark:border-gray-800 pb-4 mb-4">
        {ticket.description}
      </p>
      <div className="flex gap-2 mb-2">
        <span>دسته‌بندی:</span>
        <span className="text-amber-500">
          {ticket.category?.name ?? "نامشخص"}
        </span>
      </div>
      <div className="flex gap-2 items-center justify-between border-b border-gray-200 dark:border-gray-800 pb-4 mb-4">
        <div className="flex gap-2">
          <span>تاریخ ایجاد:</span>
          <span className="text-amber-500">
            {convertDate2Persian(ticket.created_at, true)}
          </span>
        </div>
        <div className="flex gap-2">
          <span>تاریخ آخرین ویرایش:</span>
          <span className="text-amber-500">
            {convertDate2Persian(ticket.updated_at, true)}
          </span>
        </div>
      </div>
      <TicketConversation ticket={ticket} />
    </Panel>
  );
}

export default TicketDescription;
