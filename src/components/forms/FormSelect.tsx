import type { ComponentProps } from "react";
import FormError from "./FormError";
import FormWrapper from "./FormWrapper";

export type SelectOptionType = {
  label: string;
  value: string;
};

type FormSelectProps = {
  isRequired?: boolean;
  labelKey: string;
  label?: string;
  error?: string;
  direction?: "col" | "row";
  options?: SelectOptionType[];
} & Omit<ComponentProps<"select">, "id">;

function FormSelect({
  isRequired = false,
  labelKey,
  label,
  direction = "col",
  error,
  options = [],
  ...rest
}: FormSelectProps) {
  const { className, ...moreProps } = rest;
  return (
    <FormWrapper direction={direction}>
      {label && (
        <label htmlFor={labelKey} className="select-none flex gap-1">
          {label}
          {isRequired && <span className="text-red-500">*</span>}
        </label>
      )}
      <select
        id={labelKey}
        className={`outline-none px-2 py-1 bg-gray-200 dark:bg-gray-800 not-dark:shadow border border-transparent dark:border-gray-700 rounded transition-colors duration-200 focus:border-amber-500 ${className}`}
        {...moreProps}
      >
        {options.map(({ value, label }, index) => (
          <option key={index} value={value}>
            {label}
          </option>
        ))}
      </select>
      {error && <FormError message={error} />}
    </FormWrapper>
  );
}

export default FormSelect;
