import { useState, type ComponentProps } from "react";
import { LuEye, LuEyeOff } from "react-icons/lu";
import type {
  RadioOptionType,
  SelectOptionType,
} from "../../types/global.types";

interface FormWrapperProps {
  children: React.ReactNode;
  direction?: "col" | "row";
  fullWidth?: boolean;
}

interface FormErrorProps {
  message: string;
}

interface FormElementProps {
  fullWidth?: boolean;
  isRequired?: boolean;
  labelKey: string;
  label?: string;
  error?: string;
  direction?: "col" | "row";
}

type FormButtonProps = FormElementProps & { value?: string } & Omit<
    ComponentProps<"button">,
    "id" | "required" | "value"
  >;

type FormInputProps = FormElementProps & Omit<ComponentProps<"input">, "id">;

type FormCheckboxProps = FormElementProps &
  Omit<ComponentProps<"input">, "id" | "type">;

type FormPasswordProps = FormInputProps;

type FormRadioGroupProps = FormElementProps & {
  name: string;
  options: RadioOptionType[];
  value: string | null;
  onChange: (value: string) => void;
};

type FormTextareaProps = FormElementProps &
  Omit<ComponentProps<"textarea">, "id">;

type FormSelectProps = FormElementProps & {
  options?: SelectOptionType[];
} & Omit<ComponentProps<"select">, "id">;

function FormWrapper({
  children,
  direction = "col",
  fullWidth = true,
}: FormWrapperProps) {
  const DIR = { col: "flex-col", row: "flex-row items-center" };

  return (
    <div
      className={`flex ${fullWidth ? "w-full" : ""} ${DIR[direction]} gap-1`}
    >
      {children}
    </div>
  );
}

function FormError({ message }: FormErrorProps) {
  return <p className="text-red-500 text-xs">{message}</p>;
}

export function FormButton({
  fullWidth,
  isRequired = false,
  labelKey,
  label,
  direction = "col",
  error,
  value,
  ...rest
}: FormButtonProps) {
  const { className, children, ...moreProps } = rest;

  return (
    <FormWrapper direction={direction} fullWidth={fullWidth}>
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

export function FormInput({
  fullWidth,
  isRequired = false,
  labelKey,
  label,
  direction = "col",
  error,
  ...rest
}: FormInputProps) {
  const { className, ...moreProps } = rest;
  return (
    <FormWrapper direction={direction} fullWidth={fullWidth}>
      {label && (
        <label htmlFor={labelKey} className="select-none flex gap-1">
          {label}
          {isRequired && <span className="text-red-500">*</span>}
        </label>
      )}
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

export function FomrCheckbox({
  fullWidth,
  isRequired = false,
  labelKey,
  label,
  direction = "col",
  error,
  ...rest
}: FormCheckboxProps) {
  const { className, ...moreProps } = rest;
  return (
    <FormWrapper direction={direction} fullWidth={fullWidth}>
      <input
        type="checkbox"
        id={labelKey}
        className={`outline-none px-2 py-1 bg-gray-200 dark:bg-gray-800 not-dark:shadow border border-transparent dark:border-gray-700 rounded transition-colors duration-200 focus:border-amber-500 ${className}`}
        {...moreProps}
      />
      {label && (
        <label htmlFor={labelKey} className="select-none flex gap-1">
          {label}
          {isRequired && <span className="text-red-500">*</span>}
        </label>
      )}
      {error && <FormError message={error} />}
    </FormWrapper>
  );
}

export function FormPassword({
  fullWidth,
  isRequired = false,
  labelKey,
  label,
  direction = "col",
  error,
  ...rest
}: FormPasswordProps) {
  const [show, setShow] = useState(false);
  const { className, ...moreProps } = rest;

  return (
    <FormWrapper direction={direction} fullWidth={fullWidth}>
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

export function FormRadioGroup({
  fullWidth,
  isRequired = false,
  labelKey,
  label,
  direction = "col",
  error,
  name,
  options,
  value,
  onChange,
}: FormRadioGroupProps) {
  return (
    <FormWrapper direction={direction} fullWidth={fullWidth}>
      {label && (
        <label htmlFor={labelKey} className="select-none flex gap-1">
          {label}
          {isRequired && <span className="text-red-500">*</span>}
        </label>
      )}
      <div className="flex gap-2 flex-col">
        {options.map((option) => (
          <div
            key={option.key}
            className="flex gap-4 items-center accent-amber-500"
          >
            <input
              type="radio"
              id={option.key}
              name={name}
              className="outline-none px-2 py-1 bg-gray-200 dark:bg-gray-800 not-dark:shadow border border-transparent dark:border-gray-700 rounded transition-colors duration-200 focus:border-amber-500"
              checked={option.key === value}
              onChange={() => onChange(option.key)}
            />
            <label
              htmlFor={option.key}
              className="select-none flex gap-1 flex-col cursor-pointer"
            >
              <span>{option.label}</span>
              {option.desc && (
                <span className="text-sm text-gray-500">{option.desc}</span>
              )}
            </label>
          </div>
        ))}
      </div>
      {error && <FormError message={error} />}
    </FormWrapper>
  );
}

export function FormSelect({
  fullWidth,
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
    <FormWrapper direction={direction} fullWidth={fullWidth}>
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

export function FormTextarea({
  fullWidth,
  isRequired = false,
  labelKey,
  label,
  direction = "col",
  error,
  ...rest
}: FormTextareaProps) {
  const { className, ...moreProps } = rest;
  return (
    <FormWrapper direction={direction} fullWidth={fullWidth}>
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
