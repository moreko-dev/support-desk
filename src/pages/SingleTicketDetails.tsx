import { Link, useParams } from "react-router";
import ErrorComponent from "../components/shared/ErrorComponent";
import LoadingComponent from "../components/shared/LoadingComponent";
import Panel from "../components/ui/Panel";
import TicketActivityLogs from "../features/tickets/components/TicketActivityLogs";
import TicketCustomer from "../features/tickets/components/TicketCustomer";
import TicketDescription from "../features/tickets/components/TicketDescription";
import TicketHeader from "../features/tickets/components/TicketHeader";
import useTicket from "../features/tickets/hooks/useTicket";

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
      <div className="grid grid-rows-[auto_auto] md:grid-cols-[1fr_300px] md:grid-rows-1 gap-2">
        <TicketDescription ticket={ticket} />
        <TicketCustomer ticket={ticket} />
      </div>
      <TicketActivityLogs ticketId={ticket.id} />
    </div>
  );
}

export default SingleTicketDetails;
