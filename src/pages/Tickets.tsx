import { HiDotsHorizontal } from "react-icons/hi";
import { LuPlus, LuTickets } from "react-icons/lu";
import Panel from "../components/Panel";
import PrimaryButton from "../components/buttons/PrimaryButton";
import RegularButton from "../components/buttons/RegularButton";
import FormInput from "../components/forms/FormInput";

function Tickets() {
  return (
    <div className="flex flex-col gap-2">
      <Panel className="flex gap-2 justify-between items-center">
        <div className="border-s-2 border-s-amber-500 ps-2">
          <h2 className="text-xl font-bold mb-2 flex gap-2 items-center">
            <LuTickets className="text-amber-500" />
            لیست تیکت‌ها
          </h2>
          <p className="text-gray-700 dark:text-gray-300 max-w-100 ms-2 text-sm">
            در این بخش میتوانید تمامی تیکت‌ها و درخواست‌های مشتریان خود را
            ببنید.
          </p>
        </div>
        <div>
          <PrimaryButton className="md:text-base flex gap-1 items-center">
            <LuPlus />
            <span className="hidden md:block">افزودن تیکت جدید</span>
          </PrimaryButton>
        </div>
      </Panel>
      <Panel>
        <form className="flex gap-6">
          <FormInput
            direction="row"
            labelKey="ticket_search"
            label="جستجو:"
            placeholder="بین تیکت‌ها..."
          />
          <FormInput
            direction="row"
            labelKey="ticket_status"
            label="وضعیت:"
            placeholder="مثال: باز"
          />
          <FormInput
            direction="row"
            labelKey="ticket_priority"
            label="اولویت:"
            placeholder="مثال: بالا"
          />
          <div className="flex-1"></div>
          <RegularButton className="text-sm! flex gap-2 items-center">
            <HiDotsHorizontal />
            <span>موارد بیشتر</span>
          </RegularButton>
        </form>
      </Panel>
      <div>
        <Panel className="flex items-center justify-center">
          <span className="select-none text-gray-500">
            شما هنوز تیکتی ندارید!
          </span>
        </Panel>
      </div>
    </div>
  );
}

export default Tickets;
