import type {
  CommentAuthorType,
  CommentType,
  TicketPriorityType,
  TicketStatusType,
} from "../lib/supabase/database.types";

export const THEME_KEY = "theme";

export const ticketStatuses: Record<TicketStatusType, string> = {
  open: "باز",
  pending: "در انتظار",
  resolved: "حل شده",
};

export const ticketPriorities: Record<TicketPriorityType, string> = {
  low: "پایین",
  medium: "متوسط",
  high: "بالا",
};

export const PRIORITY_DOT: Record<string, string> = {
  low: "bg-gray-400",
  medium: "bg-amber-500",
  high: "bg-orange-500",
};

export const STATUS_DOT: Record<string, string> = {
  open: "bg-blue-500",
  pending: "bg-amber-500",
  resolved: "bg-green-500",
};

export const commentTypes: Record<CommentType, string> = {
  internal_note: "یادداشت",
  reply: "پیام",
};

export const authorTypes: Record<CommentAuthorType, string> = {
  agent: "پشتیبان",
  customer: "مشتری",
};

export const periodSelectOption = [
  { label: "۷ روز اخیر", value: "7d" },
  { label: "۱۰ روز اخیر", value: "10d" },
  { label: "۱ ماه اخیر", value: "1m" },
  { label: "۳ ماه اخیر", value: "3m" },
  // { label: "۶ ماه اخیر", value: "6m" },
  { label: "۱ سال اخیر", value: "1y" },
  { label: "کل", value: "all" },
];

export const chartsStyleClassnames = [
  "text-indigo-500 dark:text-indigo-400",
  "[&_.recharts-cartesian-grid_line]:stroke-gray-200",
  "dark:[&_.recharts-cartesian-grid_line]:stroke-gray-700",
  "[&_.recharts-cartesian-axis-line]:stroke-gray-300",
  "dark:[&_.recharts-cartesian-axis-line]:stroke-gray-600",
  "[&_.recharts-cartesian-axis-tick-line]:stroke-gray-300",
  "dark:[&_.recharts-cartesian-axis-tick-line]:stroke-gray-600",
  "[&_.recharts-cartesian-axis-tick-value]:fill-gray-600",
  "dark:[&_.recharts-cartesian-axis-tick-value]:fill-gray-400",
  "[&_.recharts-tooltip-cursor]:stroke-gray-300",
  "dark:[&_.recharts-tooltip-cursor]:stroke-gray-600",
  "[&_.recharts-active-dot_circle]:stroke-white",
  "dark:[&_.recharts-active-dot_circle]:stroke-gray-900",
  "[&_.recharts-default-tooltip]:!rounded-md",
  "[&_.recharts-default-tooltip]:!bg-white",
  "[&_.recharts-default-tooltip]:!border-gray-200",
  "dark:[&_.recharts-default-tooltip]:!bg-gray-800",
  "dark:[&_.recharts-default-tooltip]:!border-gray-700",
  "[&_.recharts-tooltip-label]:text-gray-900",
  "dark:[&_.recharts-tooltip-label]:text-gray-100",
  "[&_.recharts-tooltip-item]:!text-indigo-500",
  "dark:[&_.recharts-tooltip-item]:!text-indigo-400",
].join(" ");

export const MAX_FILE_SIZE = 10 * 1024 * 1024;

export const ALLOWED_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "text/plain",
  "text/csv",
  "application/zip",
];
