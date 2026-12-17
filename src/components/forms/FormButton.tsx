import type { ComponentProps } from "react";
import FormError from "./FormError";
import FormWrapper from "./FormWrapper";

type FormButtonProps = {
  isRequired?: boolean;
  labelKey: string;
  label?: string;
  error?: string;
  value?: string;
} & Omit<ComponentProps<"button">, "id" | "required" | "value">;

function FormButton({
  isRequired = false,
  labelKey,
  label,
  error,
  value,
  ...rest
}: FormButtonProps) {
  const { className, children, ...moreProps } = rest;
  return (
    <FormWrapper>
      <div className="flex gap-2 items-center justify-between">
        {label && (
          <label htmlFor={labelKey} className="select-none flex gap-1">
            {label}
            {isRequired && <span className="text-red-500">*</span>}
            {value && <span className="text-amber-500">({value})</span>}
          </label>
        )}
        <button
          type="button"
          id={labelKey}
          className={`outline-none cursor-pointer p-1 rounded bg-gray-200 dark:bg-gray-800 border border-gray-300 not-dark:shadow dark:border-gray-700 transition-colors duration-200 hover:bg-gray-300 hover:dark:bg-gray-700 disabled:brightness-50 disabled:cursor-not-allowed ${className}`}
          {...moreProps}
        >
          {children}
        </button>
      </div>
      {error && <FormError message={error} />}
    </FormWrapper>
  );
}

export default FormButton;
