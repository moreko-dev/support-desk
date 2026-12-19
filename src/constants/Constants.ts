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
