import {
  ALLOWED_TYPES,
  MAX_FILE_SIZE,
  ticketPriorities,
  ticketStatuses,
} from "../constants/Constants";
import type {
  TicketPriorityType,
  TicketStatusType,
} from "../lib/supabase/database.types";
import type {
  ChartPeriodResponseType,
  SortableTicketKeys,
} from "../types/api.types";
import type { SelectOptionType } from "../types/global.types";

export function formatBytes(bytes: number): string {
  const UNITS = ["b", "kb", "mb"] as const;
  let value = bytes;
  let unit = 0;
  while (unit < UNITS.length - 1 && Number(value.toFixed(2)) >= 1024) {
    value /= 1024;
    unit++;
  }
  return `${Number(value.toFixed(2))}${UNITS[unit]}`;
}

export function debounce<T extends (...args: unknown[]) => void>(
  callback: T,
  delay: number,
) {
  let timeout: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => {
      callback(...args);
    }, delay);
  };
}

export function validateFile(file: File): {
  valid: boolean;
  message: string | null;
} {
  if (file.size > MAX_FILE_SIZE) {
    return {
      valid: false,
      message: "حجم فایل نباید بیشتر از ۱۰ مگابایت باشد.",
    };
  }

  if (!ALLOWED_TYPES.includes(file.type)) {
    return {
      valid: false,
      message: "فرمت فایل انتخاب‌شده مجاز نیست.",
    };
  }

  return {
    valid: true,
    message: null,
  };
}

export function getPersianDate(date: string) {
  return new Intl.DateTimeFormat("fa-IR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(`${date}T12:00:00`));
}

export function persianFormatChartData(
  data: ChartPeriodResponseType,
): ChartPeriodResponseType {
  return data.map((item) => ({
    date: getPersianDate(item.date),
    total: item.total,
  }));
}

export function toFA(value: number) {
  return value.toLocaleString("fa");
}

export function getStatusOptions(all: boolean = true): SelectOptionType[] {
  const options = Object.keys(ticketStatuses).map((s) => ({
    label: ticketStatuses[s as TicketStatusType],
    value: s,
  }));
  if (all) options.unshift({ label: "همه", value: "all" });
  return options.slice();
}

export function getPriorityOptions(all: boolean = true): SelectOptionType[] {
  const options = Object.keys(ticketPriorities).map((p) => ({
    label: ticketPriorities[p as TicketPriorityType],
    value: p,
  }));
  if (all) options.unshift({ label: "همه", value: "all" });
  return options.slice();
}

export function getSortByOptions(): SelectOptionType[] {
  return [
    { label: "تاریخ ایجاد", value: "created_at" },
    { label: "اولویت", value: "priority" },
    { label: "تاریخ حل شدن", value: "resolved_at" },
    { label: "وضعیت", value: "status" },
    { label: "شماره تیکت", value: "ticket_number" },
    { label: "عنوان", value: "title" },
    { label: "آخرین بروزرسانی", value: "updated_at" },
  ] as { value: SortableTicketKeys; label: string }[];
}

export function convertDate2Persian(
  value?: string | null,
  detail: boolean = false,
) {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? null
    : date.toLocaleDateString("fa-IR-u-ca-persian", {
        year: "numeric",
        month: "long",
        day: "numeric",
        ...(detail && {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        }),
      });
}

export async function copy2Clipboard(text: string): Promise<void> {
  await navigator.clipboard.writeText(text);
}
