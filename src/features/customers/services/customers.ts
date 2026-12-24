import { supabase } from "../../../lib/supabase/supabaseClient";
import type { Customer, PostableCustomer } from "../../../types/api.types";

export type GetCustomerProps = {
  search?: string;
  searchBy?: Exclude<keyof Customer, "created_at" | "id">;
  undefinedPhone?: boolean;
  page?: number;
  pageCount?: number;
};

const PAGE_COUNT = 10;

export async function getCustomers({
  search,
  searchBy = "name",
  undefinedPhone,
  page = 1,
  pageCount = PAGE_COUNT,
}: GetCustomerProps): Promise<{
  data: Customer[];
  totalCount: number | null;
  totalPages: number | null;
  currentPage: number | null;
} | null> {
  const from = (page - 1) * pageCount;
  const to = from + pageCount - 1;

  let query = supabase
    .from("customers")
    .select("*", { count: "exact" })
    .order("created_at", { ascending: false });

  if (search) query = query.ilike(searchBy as keyof Customer, `%${search}%`);
  if (undefinedPhone === true) query = query.is("phone", null);
  query = query.range(from, to);

  const { data, error, count } = await query;
  if (error) throw error;
  return {
    data,
    totalCount: count,
    totalPages: count ? Math.ceil(count / pageCount) : null,
    currentPage: page,
  };
}

export async function getCustomerById(id?: string): Promise<Customer | null> {
  if (!id) return null;
  const { data, error } = await supabase
    .from("customers")
    .select("*")
    .eq("id", id)
    .single();
  if (error) throw error;
  return data;
}

export async function createCustomer(
  payload: PostableCustomer,
): Promise<Customer> {
  const { data, error } = await supabase
    .from("customers")
    .insert(payload)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function updateCustomer(
  id: string,
  payload: Partial<PostableCustomer>,
): Promise<Customer> {
  const { data, error } = await supabase
    .from("customers")
    .update(payload)
    .eq("id", id)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function deleteCustomer(id: string) {
  const { error } = await supabase.from("customers").delete().eq("id", id);
  if (error) throw error;
}
