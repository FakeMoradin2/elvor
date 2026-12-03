import { createClient } from "@/lib/supabase/server";
import type { Product, ProductRow } from "@/lib/types";

const columns =
  "id, name, description, price, color, sizes, images, is_active, created_at";

function asStrings(value: unknown) {
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is string => typeof item === "string");
}

export function mapProduct(row: ProductRow): Product {
  const price = typeof row.price === "number" ? row.price : Number(row.price);
  return {
    id: row.id,
    name: row.name,
    description: row.description ?? "",
    price: Number.isFinite(price) ? price : 0,
    color: row.color ?? "",
    sizes: asStrings(row.sizes),
    images: asStrings(row.images),
    is_active: Boolean(row.is_active),
    created_at: row.created_at,
  };
}

export async function getActiveProducts() {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("products")
      .select(columns)
      .eq("is_active", true)
      .order("created_at", { ascending: false });

    if (error) {
      console.error(error.message);
      return { products: [] as Product[], error: "No pudimos cargar la colección." };
    }

    return {
      products: ((data ?? []) as ProductRow[]).map(mapProduct),
      error: null,
    };
  } catch (error) {
    console.error(error);
    return { products: [] as Product[], error: "No pudimos cargar la colección." };
  }
}

export async function getManageableProducts() {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("products")
      .select(columns)
      .order("created_at", { ascending: false });

    if (error) {
      console.error(error.message);
      return { products: [] as Product[], error: "No pudimos cargar las prendas." };
    }

    return {
      products: ((data ?? []) as ProductRow[]).map(mapProduct),
      error: null,
    };
  } catch (error) {
    console.error(error);
    return { products: [] as Product[], error: "No pudimos cargar las prendas." };
  }
}
