import { LuPlus, LuTickets } from "react-icons/lu";
import Panel from "../components/Panel";
import ErrorComponent from "../feature/common/ErrorComponent";
import LoadingComponent from "../feature/common/LoadingComponent";
import PageHeader from "../feature/common/PageHeader";
import TicketListItem from "../feature/tickets/TicketListItem";
import useTickets from "../hooks/useTickets";

function Tickets() {
  const { data: tickets, isLoading, isError, error } = useTickets();

  return (
    <div className="flex flex-col gap-2">
      <PageHeader
        Icon={LuTickets}
        title="لیست تیکت‌ها"
        description="در این بخش میتوانید تمامی تیکت‌ها و درخواست‌های مشتریان خود را ببنید."
        defaultAction={{
          Icon: LuPlus,
          to: "new",
          label: "افزودن تیکت جدید",
        }}
      />
      <div>
        {isLoading ? (
          <Panel className="flex items-center justify-center">
            <LoadingComponent />
          </Panel>
        ) : isError ? (
          <Panel className="flex items-center justify-center">
            <ErrorComponent error={error} />
          </Panel>
        ) : !tickets || tickets.length === 0 ? (
          <Panel className="flex items-center justify-center">
            <span className="select-none text-gray-500">
              شما هنوز تیکتی ندارید!
            </span>
          </Panel>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1">
            {tickets.map((ticket) => (
              <TicketListItem key={ticket.id} ticket={ticket} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
export default Tickets;
