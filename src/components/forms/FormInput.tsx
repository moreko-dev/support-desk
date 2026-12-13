import type { ComponentProps } from "react";
import FormError from "./FormError";
import FormWrapper from "./FormWrapper";

type FormInputProps = {
  labelKey: string;
  label: string;
  error?: string;
  direction?: "col" | "row";
} & Omit<ComponentProps<"input">, "id">;

function FormInput({
  labelKey,
  label,
  direction = "col",
  error,
  ...rest
}: FormInputProps) {
  const { className, ...moreProps } = rest;
  return (
    <FormWrapper direction={direction}>
      <label htmlFor={labelKey} className="select-none">
        {label}
      </label>
      <input
        type="text"
        id={labelKey}
        className={`outline-none px-2 py-1 bg-gray-200 dark:bg-gray-800 not-dark:shadow border border-transparent dark:border-gray-700 rounded transition-colors duration-200 focus:border-amber-500 ${className}`}
        {...moreProps}
      />
      {error && <FormError message={error} />}
    </FormWrapper>
  );
}

export default FormInput;
