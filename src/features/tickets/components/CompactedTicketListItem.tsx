import { useState } from "react";
import toast from "react-hot-toast";
import { LuEye, LuLoader, LuPencil, LuTrash2 } from "react-icons/lu";
import { Link } from "react-router";
import Badge from "../../../components/shared/Badge";
import {
  DangerButton,
  PrimaryButton,
  RegularButton,
} from "../../../components/ui/Buttons";
import Modal from "../../../components/ui/Modal";
import Panel from "../../../components/ui/Panel";
import {
  PRIORITY_DOT,
  STATUS_DOT,
  ticketPriorities,
  ticketStatuses,
} from "../../../constants/Constants";
import type {
  TicketPriorityType,
  TicketStatusType,
} from "../../../lib/supabase/database.types";
import type { ResponsableTicket } from "../../../types/api.types";
import useDeleteTicket from "../hooks/useDeleteTicket";

function CompactedTicketListItem({ ticket }: { ticket: ResponsableTicket }) {
  const priority: TicketPriorityType | undefined = ticket.priority;
  const status: TicketStatusType | undefined = ticket.status;

  const [deleteModalShow, setDeleteModalShow] = useState(false);
  const { mutateAsync, isPending, isError, error } = useDeleteTicket();

  const handleTicketDelete = async () => {
    await mutateAsync(ticket.id);
    if (isError) {
      toast.error(error.message);
      return;
    }
    toast.success("تیکت با موفقیت حذف شد.");
    setDeleteModalShow(false);
  };

  return (
    <Panel className="flex h-full gap-2 items-center" hoverable>
      <div>
        {ticket.ticket_number != null && (
          <span className="font-mono text-xs font-medium text-gray-500 dark:text-gray-400">
            #{ticket.ticket_number}
          </span>
        )}
      </div>
      <div className="min-w-0 flex-1">
        <Link to={`/tickets/${ticket.id}`}>
          <h3
            className="line-clamp-1 text-base font-semibold text-gray-900 dark:text-gray-50 transition-colors duration-200 hover:text-sky-500"
            title={ticket.title}
          >
            {ticket.title || "Untitled ticket"}
          </h3>
        </Link>
        {ticket.description && (
          <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
            {ticket.description}
          </p>
        )}
      </div>
      <div className="flex flex-col md:flex-row gap-3">
        <div className="flex flex-wrap items-center gap-2">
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
        </div>
        <div className="flex items-center justify-end gap-2">
          <Link to={`/tickets/${ticket.id}`} className="flex">
            <RegularButton className="text-base! p-1!">
              <LuEye />
            </RegularButton>
          </Link>
          <Link to={`/tickets/${ticket.id}/edit`} className="flex">
            <PrimaryButton className="text-base! p-1!">
              <LuPencil />
            </PrimaryButton>
          </Link>
          <DangerButton
            className="text-base! p-1!"
            onClick={() => setDeleteModalShow(true)}
          >
            <LuTrash2 />
          </DangerButton>
        </div>
      </div>
      {deleteModalShow && (
        <Modal
          title="حذف تیکت"
          onClose={() => setDeleteModalShow(false)}
          onSubmit={handleTicketDelete}
          Actions={({ onClose, onSubmit }) => {
            return (
              <>
                <DangerButton
                  className="text-base! px-4! flex gap-2 items-center"
                  onClick={onSubmit}
                  disabled={isPending}
                >
                  {isPending && <LuLoader className="animate-spin" />}حذف تیکت
                </DangerButton>
                <RegularButton className="text-base! px-4!" onClick={onClose}>
                  انصراف
                </RegularButton>
              </>
            );
          }}
        >
          <div className="flex flex-col gap-6">
            <span className="text-sm border border-red-500 border-dashed p-2 rounded bg-red-900/25">
              دقت کنید! حذف تیکت باعث میشود تمامی رکورد‌های مربوط به این تیکت
              نیز حذف گردند. مانند کامنت‌ها، لاگ های تیکت و ...
            </span>
            <span>
              آیا از حذف تیکت{" "}
              <span className="px-2 py-1 mx-1 text-sm bg-amber-500 rounded">
                {ticket.title}
              </span>{" "}
              مطمئن هستید؟
            </span>
          </div>
        </Modal>
      )}
    </Panel>
  );
}

export default CompactedTicketListItem;
