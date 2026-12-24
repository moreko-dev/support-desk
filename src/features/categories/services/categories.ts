import { supabase } from "../../../lib/supabase/supabaseClient";
import type { Category, PostableCategory } from "../../../types/api.types";

export type GetCategoriesProps = {
  search?: string;
  page?: number;
  pageCount?: number;
};

const PAGE_COUNT = 10;

export async function getCategories({
  search,
  page = 1,
  pageCount = PAGE_COUNT,
}: GetCategoriesProps): Promise<{
  data: Category[];
  totalCount: number | null;
  totalPages: number | null;
  currentPage: number | null;
} | null> {
  const from = (page - 1) * pageCount;
  const to = from + pageCount - 1;

  let query = supabase
    .from("categories")
    .select("*", { count: "exact" })
    .order("created_at", { ascending: false });

  if (search) query = query.ilike("name", `%${search}%`);
  query = query.range(from, to);

  const { data, error, count } = await query;
  if (error) throw error;
  return {
    data,
    currentPage: page,
    totalCount: count,
    totalPages: count ? Math.ceil(count / pageCount) : null,
  };
}

export async function getCategoryById(id?: string): Promise<Category | null> {
  if (!id) return null;
  const { data, error } = await supabase
    .from("categories")
    .select("*")
    .eq("id", id)
    .single();
  if (error) throw error;
  return data;
}

export async function createCategory(
  payload: PostableCategory,
): Promise<Category> {
  const { data, error } = await supabase
    .from("categories")
    .insert(payload)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function updateCategory(
  id: string,
  payload: Partial<PostableCategory>,
): Promise<Category> {
  const { data, error } = await supabase
    .from("categories")
    .update(payload)
    .eq("id", id)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function deleteCategory(id: string) {
  const { error } = await supabase.from("categories").delete().eq("id", id);
  if (error) throw error;
}
