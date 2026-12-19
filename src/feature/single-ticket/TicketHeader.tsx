import { useState } from "react";
import toast from "react-hot-toast";
import { LuLoader, LuPencil, LuTrash2 } from "react-icons/lu";
import { Link, useNavigate } from "react-router";
import DangerButton from "../../components/buttons/DangerButton";
import PrimaryButton from "../../components/buttons/PrimaryButton";
import RegularButton from "../../components/buttons/RegularButton";
import Modal from "../../components/Modal";
import Panel from "../../components/Panel";
import {
  PRIORITY_DOT,
  STATUS_DOT,
  ticketPriorities,
  ticketStatuses,
} from "../../data/Constants";
import useDeleteTicket from "../../hooks/useDeleteTicket";
import type { ResponsableTicket } from "../../types/Types";
import Badge from "../common/Badge";

function TicketHeader({ ticket }: { ticket: ResponsableTicket }) {
  const [deleteModalShow, setDeleteModalShow] = useState(false);
  const {
    mutateAsync: deleteTicket,
    isPending: isTicketPending,
    isError: isTicketError,
    error: ticketError,
  } = useDeleteTicket();
  const navigate = useNavigate();

  const handleTicketDelete = async () => {
    if (!ticket?.id) {
      toast.error("شناسه‌ی تیکت یافت نشد!");
      return;
    }
    await deleteTicket(ticket.id);
    if (isTicketError) {
      toast.error(ticketError.message);
      return;
    }
    toast.success("تیکت با موفقیت حذف شد.");
    navigate("/tickets");
    setDeleteModalShow(false);
  };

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
        <DangerButton
          className="text-base! flex gap-2 items-center py-1"
          onClick={() => setDeleteModalShow(true)}
        >
          <LuTrash2 />
          حذف
        </DangerButton>
        <span className="text-gray-700 dark:text-gray-300 ms-2">
          No. #{ticket.ticket_number}
        </span>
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
                  disabled={isTicketPending}
                >
                  {isTicketPending && <LuLoader className="animate-spin" />}حذف
                  تیکت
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

export default TicketHeader;
