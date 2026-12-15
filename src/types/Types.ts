import type { Database } from "../services/api/database.types";

export type Ticket = Database["public"]["Tables"]["tickets"]["Row"];
export type PartialTicket = Partial<Ticket>;
export type PostableTicket = Omit<
  Ticket,
  "ticket_number" | "resolved_at" | "id" | "created_at" | "updated_at"
>;
export type ResponsableTicket = Ticket & {
  category: Category | null;
  customer: Customer;
};

export type Category = Database["public"]["Tables"]["categories"]["Row"];
export type PartialCategory = Partial<Category>;
export type PostableCategory = Omit<Category, "id" | "created_at">;

export type Customer = Database["public"]["Tables"]["customers"]["Row"];
export type PartialCustomer = Partial<Customer>;
export type PostableCustomer = Omit<Customer, "id" | "created_at">;
