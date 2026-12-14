import type { IconType } from "react-icons";
import { Link } from "react-router";
import PrimaryButton from "../../components/buttons/PrimaryButton";
import Panel from "../../components/Panel";

interface PageHeaderProps {
  Icon: IconType;
  title: string;
  description?: string;
  defaultAction?: {
    to: string;
    label: string;
    Icon: IconType;
  };
  action?: React.ReactNode;
}

function PageHeader({
  Icon,
  title,
  description,
  defaultAction,
  action,
}: PageHeaderProps) {
  return (
    <Panel className="flex gap-2 justify-between items-center">
      <div className="border-s-2 border-s-amber-500 ps-2">
        <h2 className="text-xl font-bold mb-2 flex gap-2 items-center">
          <Icon className="text-amber-500" />
          {title}
        </h2>
        {description && (
          <p className="text-gray-700 dark:text-gray-300 max-w-100 ms-2 text-sm">
            {description}
          </p>
        )}
      </div>
      <div>
        {action ??
          (defaultAction && (
            <Link to={defaultAction.to}>
              <PrimaryButton className="md:text-base flex gap-1 items-center">
                <defaultAction.Icon />
                <span className="hidden md:block">{defaultAction.label}</span>
              </PrimaryButton>
            </Link>
          ))}
      </div>
    </Panel>
  );
}

export default PageHeader;
