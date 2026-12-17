import type { ComponentProps } from "react";
import FormError from "./FormError";
import FormWrapper from "./FormWrapper";

type FormTextareaProps = {
  isRequired?: boolean;
  labelKey: string;
  label?: string;
  error?: string;
  direction?: "col" | "row";
} & Omit<ComponentProps<"textarea">, "id">;

function FormTextarea({
  isRequired = false,
  labelKey,
  label,
  direction = "col",
  error,
  ...rest
}: FormTextareaProps) {
  const { className, ...moreProps } = rest;
  return (
    <FormWrapper direction={direction}>
      {label && (
        <label htmlFor={labelKey} className="select-none flex gap-1">
          {label}
          {isRequired && <span className="text-red-500">*</span>}
        </label>
      )}
      <textarea
        id={labelKey}
        className={`w-full min-h-10 max-h-50 resize-y outline-none px-2 py-1 bg-gray-200 dark:bg-gray-800 not-dark:shadow border border-transparent dark:border-gray-700 rounded transition-colors duration-200 focus:border-amber-500 ${className}`}
        {...moreProps}
      />
      {error && <FormError message={error} />}
    </FormWrapper>
  );
}

export default FormTextarea;
