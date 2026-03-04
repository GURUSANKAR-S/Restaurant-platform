import { supabase } from "@/integrations/supabase/client";

export interface MenuCategory {
  id: number;
  name: string;
  slug: string;
  display_order: number;
  is_active: boolean;
  created_at: string;
  item_count?: number;
}

export interface MenuItem {
  id: number;
  category_id: number;
  name: string;
  slug: string;
  description: string | null;
  price: number;
  image_url: string | null;
  is_available: boolean;
  is_featured: boolean;
  is_deleted: boolean;
  created_at: string;
  updated_at: string;
  menu_categories?: MenuCategory;
}

export interface PaginatedResult<T> {
  data: T[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export async function fetchCategories(): Promise<MenuCategory[]> {
  const { data, error } = await supabase
    .from("menu_categories")
    .select("*")
    .order("display_order", { ascending: true });

  if (error) throw error;
  return data || [];
}

export async function fetchMenuItems(params: {
  category_id?: number;
  search?: string;
  page?: number;
  limit?: number;
  sort_by?: string;
  order?: "asc" | "desc";
  featured_only?: boolean;
}): Promise<PaginatedResult<MenuItem>> {
  const { category_id, search, page = 1, limit = 12, sort_by = "created_at", order = "desc", featured_only } = params;

  let query = supabase
    .from("menu_items")
    .select("*, menu_categories(*)", { count: "exact" })
    .eq("is_deleted", false);

  if (category_id) query = query.eq("category_id", category_id);
  if (featured_only) query = query.eq("is_featured", true);
  if (search) query = query.or(`name.ilike.%${search}%,description.ilike.%${search}%`);

  const from = (page - 1) * limit;
  const to = from + limit - 1;

  query = query.order(sort_by as any, { ascending: order === "asc" }).range(from, to);

  const { data, error, count } = await query;
  if (error) throw error;

  const total = count || 0;
  return {
    data: data || [],
    meta: { page, limit, total, totalPages: Math.ceil(total / limit) },
  };
}

export async function fetchFeaturedItems(): Promise<MenuItem[]> {
  const { data, error } = await supabase
    .from("menu_items")
    .select("*, menu_categories(*)")
    .eq("is_featured", true)
    .eq("is_deleted", false)
    .limit(6);

  if (error) throw error;
  return data || [];
}

// Admin functions
export async function createCategory(name: string, display_order: number) {
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  const { data, error } = await supabase
    .from("menu_categories")
    .insert({ name, slug, display_order })
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function updateCategory(id: number, updates: Partial<MenuCategory>) {
  const { data, error } = await supabase
    .from("menu_categories")
    .update(updates)
    .eq("id", id)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function createMenuItem(item: Omit<MenuItem, "id" | "created_at" | "updated_at" | "is_deleted" | "menu_categories">) {
  const { data, error } = await supabase
    .from("menu_items")
    .insert(item)
    .select("*, menu_categories(*)")
    .single();
  if (error) throw error;
  return data;
}

export async function updateMenuItem(id: number, updates: Partial<MenuItem>) {
  const { menu_categories, ...cleanUpdates } = updates as any;
  const { data, error } = await supabase
    .from("menu_items")
    .update(cleanUpdates)
    .eq("id", id)
    .select("*, menu_categories(*)")
    .single();
  if (error) throw error;
  return data;
}

export async function softDeleteMenuItem(id: number) {
  const { error } = await supabase
    .from("menu_items")
    .update({ is_deleted: true })
    .eq("id", id);
  if (error) throw error;
}

export async function uploadImage(file: File): Promise<string> {
  const ext = file.name.split(".").pop();
  const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${ext}`;
  
  const { error } = await supabase.storage
    .from("menu-images")
    .upload(fileName, file, { contentType: file.type });

  if (error) throw error;

  const { data } = supabase.storage.from("menu-images").getPublicUrl(fileName);
  return data.publicUrl;
}
