import { RiArrowLeftUpLine } from "react-icons/ri";
import { Link } from "react-router";
import ErrorComponent from "../../../components/shared/ErrorComponent";
import LoadingComponent from "../../../components/shared/LoadingComponent";
import Panel from "../../../components/ui/Panel";
import CompactedTicketListItem from "../../tickets/components/CompactedTicketListItem";
import useTickets from "../../tickets/hooks/useTickets";

function LatestTickets() {
  const {
    data: result,
    isLoading,
    isError,
    error,
  } = useTickets({ page: 1, pageCount: 5 });
  const { data: tickets } = result ?? {};

  return (
    <Panel>
      <div className="border-b border-gray-200 dark:border-gray-800 pb-2 mb-2 flex items-center justify-between gap-2">
        <h3 className="text-xl font-bold">آخرین تیکت‌ها</h3>
        <Link
          to="/tickets"
          className="flex gap-1 items-center transition-colors duration-200 hover:text-sky-500"
        >
          مشاهده‌ی همه
          <RiArrowLeftUpLine />
        </Link>
      </div>
      <div className="w-full flex flex-col gap-1">
        {isLoading ? (
          <LoadingComponent />
        ) : isError ? (
          <ErrorComponent error={error} />
        ) : !tickets || tickets.length === 0 ? (
          <div className="flex items-center justify-center">
            <span className="select-none text-gray-500">
              شما هیچ تیکتی ندارید!
            </span>
          </div>
        ) : (
          tickets.map((ticket) => (
            <CompactedTicketListItem key={ticket.id} ticket={ticket} />
          ))
        )}
      </div>
    </Panel>
  );
}

export default LatestTickets;
