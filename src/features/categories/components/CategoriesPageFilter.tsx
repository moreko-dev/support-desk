import { useEffect, useRef } from "react";
import { useForm, useWatch } from "react-hook-form";
import { type SetURLSearchParams } from "react-router";
import { FormInput } from "../../../components/ui/Forms";
import Panel from "../../../components/ui/Panel";
import type { GetCategoriesProps } from "../services/categories";

export type CategoriesPageFilterType = Omit<
  Required<GetCategoriesProps>,
  "page" | "pageCount"
>;

function CategoriesPageFilter({
  setSearchParams,
}: {
  setSearchParams: SetURLSearchParams;
}) {
  const { register, control } = useForm<CategoriesPageFilterType>({
    defaultValues: { search: "" },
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
            params.set(key, value);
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
      <form>
        <FormInput
          fullWidth={false}
          labelKey="search"
          label="جستجو:"
          direction="row"
          placeholder="جستجو برای..."
          {...register("search")}
        />
      </form>
    </Panel>
  );
}

export default CategoriesPageFilter;
