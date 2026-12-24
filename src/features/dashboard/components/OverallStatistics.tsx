import { IoCheckmarkDoneOutline } from "react-icons/io5";
import { LuClock10, LuLockOpen, LuTickets, LuUsers } from "react-icons/lu";
import Panel from "../../../components/ui/Panel";
import type { OverallCardProps } from "./OverallCard";
import OverallCard from "./OverallCard";

const stats: OverallCardProps[] = [
  {
    title: "کل تیکت‌ها",
    value: 1248,
    color: "blue",
    icon: <LuTickets />,
    description: "از ابتدای فعالیت",
  },
  {
    title: "مشتریان",
    value: 26,
    color: "gray",
    icon: <LuUsers />,
    description: "تعداد کل مشتریان ثبت شده",
  },
  {
    title: "تیکت‌های باز",
    value: 86,
    color: "amber",
    icon: <LuLockOpen />,
    description: "در انتظار رسیدگی",
  },
  {
    title: "در حال بررسی",
    value: 34,
    color: "purple",
    icon: <LuClock10 />,
    description: "ارجاع‌شده به کارشناسان",
  },
  {
    title: "حل‌شده",
    value: 1102,
    color: "green",
    icon: <IoCheckmarkDoneOutline />,
    description: "تیکت‌های موفق",
  },
];

function OverallStatistics() {
  return (
    <Panel>
      <h3 className="font-bold text-xl border-b border-gray-200 dark:border-gray-800 pb-2 mb-2">
        آمار کلی
      </h3>
      <div className="flex flex-nowrap gap-2 overflow-x-auto py-2">
        {stats.map((stat) => (
          <div
            key={stat.title}
            className="flex w-60 shrink-0 flex-col [&>article]:flex-1"
          >
            <OverallCard {...stat} />
          </div>
        ))}
      </div>
    </Panel>
  );
}

export default OverallStatistics;
