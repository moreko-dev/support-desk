import { useState, type ComponentProps } from "react";
import { LuEye, LuEyeOff } from "react-icons/lu";
import FormError from "./FormError";
import FormWrapper from "./FormWrapper";

type FormPasswordProps = {
  isRequired?: boolean;
  labelKey: string;
  label?: string;
  error?: string;
} & Omit<ComponentProps<"input">, "id">;

function FormPassword({
  isRequired = false,
  labelKey,
  label,
  error,
  ...rest
}: FormPasswordProps) {
  const [show, setShow] = useState(false);
  const { className, ...moreProps } = rest;

  return (
    <FormWrapper>
      {label && (
        <label htmlFor={labelKey} className="select-none flex gap-1">
          {label}
          {isRequired && <span className="text-red-500">*</span>}
        </label>
      )}
      <div className="flex gap-1">
        <input
          type={show ? "text" : "password"}
          id={labelKey}
          className={`flex-1 outline-none px-2 py-1 bg-gray-200 dark:bg-gray-800 not-dark:shadow border border-transparent dark:border-gray-700 rounded transition-colors duration-200 focus:border-amber-500 ${className}`}
          {...moreProps}
        />
        <button
          type="button"
          className="cursor-pointer outline-none p-2 bg-gray-200 dark:bg-gray-800 not-dark:shadow border border-transparent dark:border-gray-700 rounded transition-colors duration-200 hover:border-amber-500"
          onClick={() => setShow((prev) => !prev)}
        >
          {show ? <LuEyeOff /> : <LuEye />}
        </button>
      </div>
      {error && <FormError message={error} />}
    </FormWrapper>
  );
}

export default FormPassword;
