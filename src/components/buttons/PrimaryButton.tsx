import type { ComponentProps } from "react";
import RegularButton from "./RegularButton";

function PrimaryButton(props: ComponentProps<"button">) {
  const { children, className, ...rest } = props;

  return (
    <RegularButton
      className={`text-gray-50! bg-sky-500! border-sky-600! dark:border-sky-400! hover:bg-sky-600! ${className}`}
      {...rest}
    >
      {children}
    </RegularButton>
  );
}

export default PrimaryButton;
