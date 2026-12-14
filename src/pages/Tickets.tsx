import { useMemo } from "react";
import { HiDotsHorizontal } from "react-icons/hi";
import { IoReload } from "react-icons/io5";
import { LuLoader, LuPlus, LuTickets } from "react-icons/lu";
import Panel from "../components/Panel";
import RegularButton from "../components/buttons/RegularButton";
import FormInput from "../components/forms/FormInput";
import FormSelect from "../components/forms/FormSelect";
import PageHeader from "../feature/common/PageHeader";
import useTicket from "../hooks/useTickets";
import { getPriorityOptions, getStatusOptions } from "../utils/Utils";

function Tickets() {
  const { data: tickets, isLoading, isError, error } = useTicket();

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
        <Panel className="flex items-center justify-center">
          {isLoading ? (
            <span className="select-none text-gray-500 flex gap-1 items-center">
              <LuLoader className="animate-spin" />
              در حال بارگزاری...
            </span>
          ) : isError ? (
            <span className="select-none flex flex-col gap-2">
              <span className="text-red-500">
                خطایی در هنگام دریافت اطلاعات رخ داد!
              </span>
              <span className="block mb-2 text-center">{error.message}</span>
              <RegularButton className="text-base! flex gap-2 items-center justify-center">
                <IoReload />
                تلاش مجدد
              </RegularButton>
            </span>
          ) : tickets?.length === 0 ? (
            <span className="select-none text-gray-500">
              شما هنوز تیکتی ندارید!
            </span>
          ) : (
            tickets?.map((ticket) => <div>{ticket.title}</div>)
          )}
        </Panel>
      </div>
    </div>
  );
}

export default Tickets;
