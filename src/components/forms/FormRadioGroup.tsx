import FormError from "./FormError";
import FormWrapper from "./FormWrapper";

export type RadioOptionType = {
  key: string;
  label: string;
  desc?: string;
};

type FormRadioGroupProps = {
  name: string;
  isRequired?: boolean;
  labelKey: string;
  label?: string;
  error?: string;
  direction?: "col" | "row";
  options: RadioOptionType[];
  value: string | null;
  onChange: (value: string) => void;
};

function FormRadioGroup({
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
    <FormWrapper direction={direction}>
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

export default FormRadioGroup;
