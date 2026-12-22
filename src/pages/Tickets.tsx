import { LuPlus, LuTickets } from "react-icons/lu";
import { useSearchParams } from "react-router";
import ErrorComponent from "../components/shared/ErrorComponent";
import LoadingComponent from "../components/shared/LoadingComponent";
import PageHeader from "../components/shared/PageHeader";
import Pagination from "../components/shared/Pagination";
import Panel from "../components/ui/Panel";
import TicketListItem from "../features/tickets/components/TicketListItem";
import TicketsPageFilter from "../features/tickets/components/TicketsPageFilter";
import useTickets from "../features/tickets/hooks/useTickets";
import type { GetTicketsProps } from "../features/tickets/services/tickets";
import { toFA } from "../utils/Utils";

function normalizeFilters(filters: Record<string, string>): GetTicketsProps {
  return {
    ...filters,
    ...(filters.status === "all" && { status: null }),
    ...(filters.priority === "all" && { priority: null }),
    ascending: filters.ascending === "true" ? true : false,
  } as GetTicketsProps;
}

function Tickets() {
  const [searchParams, setSearchParams] = useSearchParams();
  const filters = normalizeFilters(Object.fromEntries(searchParams.entries()));
  const { data: result, isLoading, isError, error } = useTickets(filters);
  const { data: tickets, currentPage, totalCount, totalPages } = result ?? {};

  return (
    <div className="flex flex-col gap-2">
      <PageHeader
        Icon={LuTickets}
        title={`لیست تیکت‌ها ${totalCount ? `(${toFA(totalCount)} مورد)` : ""}`}
        description="در این بخش میتوانید تمامی تیکت‌ها و درخواست‌های مشتریان خود را ببنید."
        defaultAction={{
          Icon: LuPlus,
          to: "new",
          label: "افزودن تیکت جدید",
        }}
      />
      <TicketsPageFilter setSearchParams={setSearchParams} />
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
      {currentPage && totalPages && (
        <Pagination
          setSearchParams={setSearchParams}
          currentPage={currentPage}
          totalPages={totalPages}
        />
      )}
    </div>
  );
}
export default Tickets;
