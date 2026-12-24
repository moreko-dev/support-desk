import { useEffect, useRef, useState } from "react";
import {
  Controller,
  FormProvider,
  useForm,
  useFormContext,
  useWatch,
} from "react-hook-form";
import { FaArrowDownAZ, FaArrowUpAZ } from "react-icons/fa6";
import { LuFilter, LuX } from "react-icons/lu";
import { type SetURLSearchParams } from "react-router";
import { GhostButton, RegularButton } from "../../../components/ui/Buttons";
import {
  FormButton,
  FormInput,
  FormSelect,
} from "../../../components/ui/Forms";
import Panel from "../../../components/ui/Panel";
import type {
  TicketPriorityType,
  TicketStatusType,
} from "../../../lib/supabase/database.types";
import {
  getPriorityOptions,
  getSortByOptions,
  getStatusOptions,
} from "../../../utils/Utils";
import type { GetTicketsProps } from "../services/tickets";

export type TicketPageFilterType = Omit<
  Required<GetTicketsProps>,
  "page" | "priority" | "status" | "pageCount"
> & {
  priority: TicketPriorityType | "all";
  status: TicketStatusType | "all";
};

const statusOptions = getStatusOptions();
const priorityOptions = getPriorityOptions();
const sortByOptions = getSortByOptions();

function TicketsPageFilter({
  setSearchParams,
}: {
  setSearchParams: SetURLSearchParams;
}) {
  const methods = useForm<TicketPageFilterType>({
    defaultValues: {
      ascending: false,
      category_id: "",
      customer_id: "",
      priority: "all",
      search: "",
      sortBy: "created_at",
      status: "all",
    },
  });
  const filters = useWatch({ control: methods.control });
  const [mobileFilterPanelShow, setMobileFilterPanelShow] = useState(false);
  const filtersKey = JSON.stringify(filters);
  const prevFiltersRef = useRef(filtersKey);

  useEffect(() => {
    if (prevFiltersRef.current === filtersKey) return;

    const timeout = setTimeout(() => {
      prevFiltersRef.current = filtersKey;

      setSearchParams((prev) => {
        const params = new URLSearchParams(prev);
        Object.entries(filters).forEach(([key, value]) => {
          if (value === undefined || value === null || value === "") {
            params.delete(key);
          } else {
            params.set(key, value as string);
          }
        });
        params.set("page", "1");
        return params;
      });
    }, 500);
    return () => clearTimeout(timeout);
  }, [filtersKey, filters, setSearchParams]);

  return (
    <Panel>
      <FormProvider {...methods}>
        <form className="w-full">
          <div className="flex gap-2 items-center justify-between md:hidden">
            <SearchInput isMobileLayout={true} />
            <RegularButton
              type="button"
              onClick={() => setMobileFilterPanelShow(true)}
            >
              <LuFilter />
            </RegularButton>
            {mobileFilterPanelShow && (
              <MobileFilterPanel
                hidePanel={() => setMobileFilterPanelShow(false)}
              />
            )}
          </div>
          <div className="hidden md:flex gap-4 items-center justify-start">
            <SearchInput />
            <PriorityInput />
            <StatusInput />
            <div className="flex gap-2 items-center">
              <SortByInput />
              <AscendingInput />
            </div>
          </div>
        </form>
      </FormProvider>
    </Panel>
  );
}

function MobileFilterPanel({ hidePanel }: { hidePanel: () => void }) {
  return (
    <div
      className="fixed inset-0 z-1 bg-black/75 backdrop-blur-xs"
      onClick={hidePanel}
    >
      <div
        className="absolute bottom-0 left-0 right-0 rounded-t-3xl bg-gray-50 dark:bg-gray-950 dark:border dark:border-gray-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between py-4 px-6 border-b border-b-gray-100 dark:border-b-gray-900">
          <h3 className="text-lg font-bold ">فیلتر تیکت‌ها</h3>
          <GhostButton onClick={hidePanel}>
            <LuX />
          </GhostButton>
        </div>
        <div className="p-4">
          <div className="w-full flex flex-col gap-4">
            <PriorityInput isMobileLayout={true} />
            <StatusInput isMobileLayout={true} />
            <SortByInput isMobileLayout={true} />
            <AscendingInput isMobileLayout={true} />
          </div>
        </div>
      </div>
    </div>
  );
}

function SearchInput({ isMobileLayout = false }: { isMobileLayout?: boolean }) {
  const { control } = useFormContext<TicketPageFilterType>();

  return (
    <Controller
      name="search"
      control={control}
      render={({ field }) => (
        <FormInput
          {...field}
          fullWidth={false}
          labelKey="search"
          {...(isMobileLayout && { label: "جستجو:" })}
          direction="row"
          placeholder="جستجو برای..."
        />
      )}
    />
  );
}

function PriorityInput({
  isMobileLayout = false,
}: {
  isMobileLayout?: boolean;
}) {
  const { control } = useFormContext<TicketPageFilterType>();
  const direction = isMobileLayout ? "col" : "row";

  return (
    <Controller
      name="priority"
      control={control}
      render={({ field }) => (
        <FormSelect
          {...field}
          fullWidth={isMobileLayout}
          labelKey="priority"
          {...(isMobileLayout && { label: "اولویت:" })}
          direction={direction}
          options={priorityOptions}
        />
      )}
    />
  );
}

function StatusInput({ isMobileLayout = false }: { isMobileLayout?: boolean }) {
  const { control } = useFormContext<TicketPageFilterType>();
  const direction = isMobileLayout ? "col" : "row";

  return (
    <Controller
      name="status"
      control={control}
      render={({ field }) => (
        <FormSelect
          {...field}
          fullWidth={isMobileLayout}
          labelKey="status"
          {...(isMobileLayout && { label: "وضعیت:" })}
          direction={direction}
          options={statusOptions}
        />
      )}
    />
  );
}

function SortByInput({ isMobileLayout = false }: { isMobileLayout?: boolean }) {
  const { control } = useFormContext<TicketPageFilterType>();
  const direction = isMobileLayout ? "col" : "row";

  return (
    <Controller
      name="sortBy"
      control={control}
      render={({ field }) => (
        <FormSelect
          {...field}
          fullWidth={isMobileLayout}
          labelKey="sort_by"
          {...(isMobileLayout && { label: "مرتب‌سازی بر حسب:" })}
          direction={direction}
          options={sortByOptions}
        />
      )}
    />
  );
}

function AscendingInput({
  isMobileLayout = false,
}: {
  isMobileLayout?: boolean;
}) {
  const { control } = useFormContext<TicketPageFilterType>();
  const filters = useWatch({ control });

  return (
    <Controller
      name="ascending"
      control={control}
      render={({ field }) => (
        <FormButton
          labelKey="ascending"
          fullWidth={isMobileLayout}
          {...(isMobileLayout && { label: "ترتیب مرتب‌سازی:" })}
          className="flex items-center justify-center size-9 text-lg"
          onClick={() => field.onChange(!filters.ascending)}
        >
          {filters.ascending ? <FaArrowUpAZ /> : <FaArrowDownAZ />}
        </FormButton>
      )}
    />
  );
}

export default TicketsPageFilter;
