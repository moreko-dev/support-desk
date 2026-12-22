import { useEffect } from "react";
import { useForm, useWatch } from "react-hook-form";
import { type SetURLSearchParams } from "react-router";
import { FormInput } from "../../../components/ui/Forms";
import Panel from "../../../components/ui/Panel";
import type { GetCategoriesProps } from "../services/categories";

export type CategoriesPageFilterType = Omit<
  Required<GetCategoriesProps>,
  "page"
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

  useEffect(() => {
    const timeout = setTimeout(() => {
      setSearchParams((prev) => {
        const params = new URLSearchParams(prev);
        Object.entries(filters).forEach(([key, value]) => {
          if (value === undefined || value === null || value === "") {
            params.delete(key);
          } else {
            params.set(key, value);
          }
        });
        return params;
      });
    }, 500);
    return () => clearTimeout(timeout);
  }, [filters, setSearchParams]);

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
