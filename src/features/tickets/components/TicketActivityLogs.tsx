import { LuLoader } from "react-icons/lu";
import ErrorComponent from "../../../components/shared/ErrorComponent";
import Panel from "../../../components/ui/Panel";
import type { ActivityActionType } from "../../../lib/supabase/database.types";
import type { TicketActivity } from "../../../types/api.types";
import { convertDate2Persian } from "../../../utils/Utils";
import { useActivityByTicketId } from "../../ticket-activities/hooks/useActivity";

function TicketActivityLogs({ ticketId }: { ticketId: string }) {
  const {
    data: logs,
    isLoading,
    isError,
    error,
  } = useActivityByTicketId(ticketId);

  return (
    <Panel>
      <h3 className="text-lg font-bold border-b border-gray-200 dark:border-gray-800 pb-2 mb-4">
        تاریخچه‌ی تغییرات تیکت
      </h3>
      <div className="w-full max-h-100 overflow-x-auto">
        {isLoading ? (
          <span className="w-full flex gap-2 items-center justify-center text-sm">
            <LuLoader className="animate-spin" />
            در حال بارگزاری...
          </span>
        ) : isError ? (
          <ErrorComponent error={error} />
        ) : !logs || logs.length === 0 ? (
          <span className="block text-center text-gray-700 dark:text-gray-300">
            فعالیتی ثبت نشده!
          </span>
        ) : (
          <TicketActivityTimeline activities={logs} />
        )}
      </div>
    </Panel>
  );
}

const valueLabels: Record<string, string> = {
  open: "باز",
  pending: "در حال بررسی",
  resolved: "حل‌شده",
  low: "کم",
  medium: "متوسط",
  high: "زیاد",
};

const formatValue = (value: string | null) =>
  value === null ? "نامشخص" : (valueLabels[value] ?? value);

const changeMessage = (field: string, a: TicketActivity) =>
  `${field} تیکت از «${formatValue(a.old_value)}» به «${formatValue(a.new_value)}» تغییر کرد`;

const messages: Record<ActivityActionType, (a: TicketActivity) => string> = {
  created: () => "تیکت ایجاد شد",
  status_changed: (a) => changeMessage("وضعیت", a),
  priority_changed: (a) => changeMessage("اولویت", a),
  category_changed: (a) => changeMessage("دسته‌بندی", a),
  reopened: () => "تیکت دوباره باز شد",
};

const dotColors: Record<ActivityActionType, string> = {
  created: "bg-green-500",
  status_changed: "bg-blue-500",
  priority_changed: "bg-amber-500",
  category_changed: "bg-purple-500",
  reopened: "bg-red-500",
};

type Props = {
  activities: TicketActivity[];
};

export function TicketActivityTimeline({ activities }: Props) {
  if (activities.length === 0) {
    return (
      <p dir="rtl" className="text-sm text-gray-500 dark:text-gray-400">
        هنوز فعالیتی ثبت نشده است.
      </p>
    );
  }

  return (
    <ol dir="rtl">
      {activities.map((activity) => (
        <li
          key={activity.id}
          className="relative border-s-2 border-gray-200 pb-6 ps-5 last:pb-0 dark:border-gray-700"
        >
          <div className="flex gap-2 items-center">
            <span
              className={`size-3 rounded-full ${dotColors[activity.action as ActivityActionType]}`}
            />
            <p className="text-sm font-medium text-gray-800 dark:text-gray-100">
              {messages[activity.action as ActivityActionType](activity)}
            </p>
          </div>
          <time
            dateTime={activity.created_at}
            className="text-xs text-gray-500 dark:text-gray-400"
          >
            {convertDate2Persian(activity.created_at, true)}
          </time>
        </li>
      ))}
    </ol>
  );
}

export default TicketActivityLogs;
