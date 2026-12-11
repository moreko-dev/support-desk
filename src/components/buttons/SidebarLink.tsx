import type { ComponentProps } from "react";
import RegularButton from "../../components/buttons/RegularButton";

function SidebarLink(props: ComponentProps<"button">) {
  const { children, className, ...rest } = props;
  return (
    <RegularButton
      className={`bg-transparent! border-transparent! rounded-none! border-r-2! border-r-amber-500! hover:bg-gray-200/50! hover:dark:bg-gray-800/50! *:transition-all *:duration-200 hover:*:-translate-x-1 hover:*:text-amber-200 ${className}`}
      {...rest}
    >
      {children}
    </RegularButton>
  );
}

export default SidebarLink;
