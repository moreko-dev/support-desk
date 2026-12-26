import type { Database } from "../lib/supabase/database.types";

export type Tables = Database["public"]["Tables"];
export type GetTableRowsType<K extends keyof Tables> = Tables[K]["Row"];
export type OmitableFields = "id" | "created_at";

export type Ticket = GetTableRowsType<"tickets">;
export type PartialTicket = Partial<Ticket>;
export type PostableTicket = Omit<
  Ticket,
  OmitableFields | "ticket_number" | "resolved_at" | "updated_at"
>;
export type ResponsableTicket = Ticket & {
  category: Category | null;
  customer: Customer;
};
export type SortableTicketKeys = keyof Omit<
  ResponsableTicket,
  "category_id" | "customer_id" | "category" | "customer" | "id" | "description"
>;

export type Category = GetTableRowsType<"categories">;
export type PartialCategory = Partial<Category>;
export type PostableCategory = Omit<Category, OmitableFields>;

export type Customer = GetTableRowsType<"customers">;
export type PartialCustomer = Partial<Customer>;
export type PostableCustomer = Omit<Customer, OmitableFields>;

export type Comment = GetTableRowsType<"comments">;
export type PartialComment = Partial<Comment>;
export type PostableComment = Omit<Comment, OmitableFields>;
export type ResponsableComment = Comment & {
  attachments: Attachment[];
};

export type TicketActivity = GetTableRowsType<"ticket_activities">;
export type PartialTicketActivity = Partial<TicketActivity>;
export type PostableTicketActivity = Omit<TicketActivity, OmitableFields>;

export type ChartPeriodType = "7d" | "10d" | "1m" | "3m" | "6m" | "1y" | "all";
export type ChartPeriodResponseType = { date: string; total: number }[];

export type UploadedFileResponseType = {
  id: string;
  path: string;
  fullPath: string;
};

export type Attachment = GetTableRowsType<"attachments">;
export type PartialAttachment = Partial<Attachment>;
export type PostableAttachment = Omit<Attachment, OmitableFields>;
