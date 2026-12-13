import type { ComponentProps } from "react";
import RegularButton from "./RegularButton";

function DangerButton(props: ComponentProps<"button">) {
  const { children, className, ...rest } = props;

  return (
    <RegularButton
      className={`text-gray-50! bg-red-500! border-red-600! dark:border-red-400! hover:bg-red-600! ${className}`}
      {...rest}
    >
      {children}
    </RegularButton>
  );
}

export default DangerButton;
