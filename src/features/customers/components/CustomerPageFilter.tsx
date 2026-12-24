import { useEffect, useRef } from "react";
import { useForm, useWatch } from "react-hook-form";
import type { SetURLSearchParams } from "react-router";
import {
  FomrCheckbox,
  FormInput,
  FormSelect,
} from "../../../components/ui/Forms";
import Panel from "../../../components/ui/Panel";
import type { GetCustomerProps } from "../services/customers";

export type CustomerPageFilterType = Omit<
  Required<GetCustomerProps>,
  "page" | "pageCount"
>;

function CustomerPageFilter({
  setSearchParams,
}: {
  setSearchParams: SetURLSearchParams;
}) {
  const { register, control } = useForm<CustomerPageFilterType>({
    defaultValues: {
      search: "",
      searchBy: "name",
      undefinedPhone: false,
    },
  });
  const filters = useWatch({ control });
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
      <form className="flex flex-wrap gap-4">
        <div className="flex gap-2">
          <FormInput
            labelKey="search"
            direction="row"
            fullWidth={false}
            placeholder="جستجو برای..."
            {...register("search")}
          />
          <FormSelect
            labelKey="searchBy"
            direction="row"
            fullWidth={false}
            {...register("searchBy")}
            options={[
              { label: "نام", value: "name" },
              { label: "شماره تماس", value: "phone" },
              { label: "ایمیل", value: "email" },
            ]}
          />
        </div>
        <FomrCheckbox
          labelKey="undefinedPhone"
          label="کاربران بدون شماره"
          direction="row"
          fullWidth={false}
          {...register("undefinedPhone")}
        />
      </form>
    </Panel>
  );
}

export default CustomerPageFilter;
