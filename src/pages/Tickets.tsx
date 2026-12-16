import { useMemo } from "react";
import { HiDotsHorizontal } from "react-icons/hi";
import { LuPlus, LuTickets } from "react-icons/lu";
import Panel from "../components/Panel";
import RegularButton from "../components/buttons/RegularButton";
import FormInput from "../components/forms/FormInput";
import FormSelect from "../components/forms/FormSelect";
import ErrorComponent from "../feature/common/ErrorComponent";
import LoadingComponent from "../feature/common/LoadingComponent";
import PageHeader from "../feature/common/PageHeader";
import TicketListItem from "../feature/tickets/TicketListItem";
import useTickets from "../hooks/useTickets";
import { getPriorityOptions, getStatusOptions } from "../utils/Utils";

function Tickets() {
  const { data: tickets, isLoading, isError, error } = useTickets();

  const statusOptions = useMemo(() => getStatusOptions(), []);
  const priorityOptions = useMemo(() => getPriorityOptions(), []);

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
      <Panel>
        <form className="flex gap-6">
          <FormInput
            direction="row"
            labelKey="ticket_search"
            label="جستجو:"
            placeholder="بین تیکت‌ها..."
          />
          <FormSelect
            className="min-w-30"
            direction="row"
            labelKey="ticket_status"
            label="وضعیت:"
            options={statusOptions}
          />
          <FormSelect
            className="min-w-30"
            direction="row"
            labelKey="ticket_priority"
            label="اولویت:"
            options={priorityOptions}
          />
          <div className="flex-1"></div>
          <RegularButton
            className="text-sm! flex gap-2 items-center"
            type="button"
          >
            <HiDotsHorizontal />
            <span>موارد بیشتر</span>
          </RegularButton>
        </form>
      </Panel>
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
