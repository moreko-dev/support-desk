import { Link, useParams } from "react-router";
import Panel from "../components/Panel";
import ErrorComponent from "../feature/common/ErrorComponent";
import LoadingComponent from "../feature/common/LoadingComponent";
import TicketActivityLogs from "../feature/single-ticket/TicketActivityLogs";
import TicketAdditionalInfo from "../feature/single-ticket/TicketAdditionalInfo";
import TicketCustomer from "../feature/single-ticket/TicketCustomer";
import TicketDescription from "../feature/single-ticket/TicketDescription";
import TicketHeader from "../feature/single-ticket/TicketHeader";
import useTicket from "../hooks/useTicket";

function SingleTicketDetails() {
  const { ticketId } = useParams();
  const { data: ticket, isLoading, isError, error } = useTicket(ticketId ?? "");

  if (isLoading) {
    return (
      <Panel className="flex gap-4 flex-col items-center justify-center">
        <LoadingComponent />
      </Panel>
    );
  }

  if (isError) {
    return (
      <Panel className="flex gap-4 flex-col items-center justify-center">
        <ErrorComponent error={error} />
      </Panel>
    );
  }

  if (!ticket) {
    return (
      <Panel className="flex gap-4 flex-col items-center justify-center">
        <p className="text-2xl">تیکت موردنظر وجود ندارد!</p>
        <Link
          to="/tickets"
          className="text-sky-500 underline underline-offset-2"
        >
          مشاهده‌ی تیکت‌ها
        </Link>
      </Panel>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <TicketHeader ticket={ticket} />
      <div className="grid grid-cols-[1fr_300px] gap-2">
        <TicketDescription ticket={ticket} />
        <TicketCustomer ticket={ticket} />
      </div>
      <TicketActivityLogs ticketId={ticket.id} />
      <TicketAdditionalInfo ticket={ticket} />
    </div>
  );
}

export default SingleTicketDetails;
