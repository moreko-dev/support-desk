import type { ComponentProps } from "react";

function Button(props: ComponentProps<"button">) {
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

export default Button;
