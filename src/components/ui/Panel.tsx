import type { ComponentProps } from "react";

type PanelProps = {
  hoverable?: boolean;
} & ComponentProps<"div">;

function Panel({ hoverable = false, ...props }: PanelProps) {
  const { className, children, ...rest } = props;
  return (
    <div
      className={`bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 not-dark:shadow-md p-3 rounded ${hoverable ? "transition-colors duration-200 hover:bg-gray-200/60 dark:hover:bg-gray-800/60 hover:border-gray-300 dark:hover:border-gray-700 not-dark:hover:shadow-lg" : ""} ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}

export default Panel;
