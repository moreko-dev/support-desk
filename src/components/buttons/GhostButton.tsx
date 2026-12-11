import type { ComponentProps } from "react";
import RegularButton from "../../components/buttons/RegularButton";

function GhostButton(props: ComponentProps<"button">) {
  const { children, className, ...rest } = props;

  return (
    <RegularButton
      className={`bg-transparent! border-none! hover:bg-gray-300! hover:dark:bg-gray-800! ${className}`}
      {...rest}
    >
      {children}
    </RegularButton>
  );
}

export default GhostButton;
