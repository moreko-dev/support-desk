import type { ComponentProps } from "react";

function Panel(props: ComponentProps<"div">) {
  const { className, children, ...rest } = props;
  return (
    <div
      className={`bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 not-dark:shadow-md p-3 rounded ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}

export default Panel;
