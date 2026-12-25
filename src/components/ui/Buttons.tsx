import type { ComponentProps } from "react";

type ButtonProps = ComponentProps<"button">;

export function RegularButton(props: ButtonProps) {
  const { children, className, ...rest } = props;

  return (
    <button
      className={`outline-none cursor-pointer text-lg p-2 rounded bg-gray-200 dark:bg-gray-800 border border-gray-300 not-dark:shadow dark:border-gray-700 transition-colors duration-200 hover:bg-gray-300 hover:dark:bg-gray-700 disabled:brightness-50 disabled:cursor-not-allowed ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}

export function PrimaryButton(props: ButtonProps) {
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

export function WarningButton(props: ButtonProps) {
  const { children, className, ...rest } = props;

  return (
    <RegularButton
      className={`text-gray-50! bg-amber-500! border-amber-600! dark:border-amber-400! hover:bg-amber-600! ${className}`}
      {...rest}
    >
      {children}
    </RegularButton>
  );
}

export function GhostButton(props: ButtonProps) {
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

export function DangerButton(props: ButtonProps) {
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

export function SidebarLinkButton(props: ButtonProps) {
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
