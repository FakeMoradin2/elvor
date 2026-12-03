"use server";

import { revalidatePath } from "next/cache";
import { getAdminContext } from "@/lib/auth";
import { BUCKET, IMAGE_PATH, PRODUCT_ID } from "@/lib/constants";
import { mapProduct } from "@/lib/products";
import type { MutationResult, ProductDraft, ProductRow, SaveResult } from "@/lib/types";
import { normalizeProductDraft } from "@/lib/validators";

const columns =
  "id, name, description, price, color, sizes, images, is_active, created_at";

async function requireAdmin() {
  const context = await getAdminContext();
  if (!context.userId) {
    return { supabase: context.supabase, error: "Tu sesión expiró. Entra de nuevo." };
  }
  if (!context.isAdmin) {
    return { supabase: context.supabase, error: "No tienes permisos de administración." };
  }
  return { supabase: context.supabase, error: null };
}

function refreshCatalog() {
  revalidatePath("/");
  revalidatePath("/admin");
}

export async function saveProduct(
  id: string | null,
  draft: ProductDraft,
): Promise<SaveResult> {
  const auth = await requireAdmin();
  if (auth.error) return { ok: false, error: auth.error };

  const normalized = normalizeProductDraft(draft);
  if ("error" in normalized) return { ok: false, error: normalized.error };

  if (id !== null && !PRODUCT_ID.test(id)) {
    return { ok: false, error: "La prenda no es válida." };
  }

  const payload = normalized.data;

  if (id === null) {
    const { data, error } = await auth.supabase
      .from("products")
      .insert(payload)
      .select(columns)
      .single();

    if (error || !data) {
      console.error(error?.message);
      return { ok: false, error: "No se pudo guardar la prenda." };
    }

    refreshCatalog();
    return { ok: true, product: mapProduct(data as ProductRow), warning: null };
  }

  const { data: current, error: currentError } = await auth.supabase
    .from("products")
    .select("images")
    .eq("id", id)
    .maybeSingle();

  if (currentError || !current) {
    return { ok: false, error: "No encontramos la prenda." };
  }

  const previous = Array.isArray(current.images)
    ? current.images.filter((image): image is string => typeof image === "string")
    : [];

  const { data, error } = await auth.supabase
    .from("products")
    .update(payload)
    .eq("id", id)
    .select(columns)
    .single();

  if (error || !data) {
    console.error(error?.message);
    return { ok: false, error: "No se pudo guardar la prenda." };
  }

  const removed = previous.filter(
    (image) => IMAGE_PATH.test(image) && !payload.images.includes(image),
  );
  let warning: string | null = null;
  if (removed.length > 0) {
    const { error: storageError } = await auth.supabase.storage.from(BUCKET).remove(removed);
    if (storageError) {
      console.error(storageError.message);
      warning = "La prenda se guardó, pero algunas fotografías no se pudieron borrar.";
    }
  }

  refreshCatalog();
  return { ok: true, product: mapProduct(data as ProductRow), warning };
}

export async function setProductVisibility(
  id: string,
  isActive: boolean,
): Promise<MutationResult> {
  const auth = await requireAdmin();
  if (auth.error) return { ok: false, error: auth.error };
  if (!PRODUCT_ID.test(id) || typeof isActive !== "boolean") {
    return { ok: false, error: "No se pudo actualizar la prenda." };
  }

  const { data, error } = await auth.supabase
    .from("products")
    .update({ is_active: isActive })
    .eq("id", id)
    .select("id")
    .maybeSingle();

  if (error || !data) {
    console.error(error?.message);
    return { ok: false, error: "No se pudo actualizar la visibilidad." };
  }

  refreshCatalog();
  return { ok: true };
}

export async function deleteProduct(id: string): Promise<MutationResult> {
  const auth = await requireAdmin();
  if (auth.error) return { ok: false, error: auth.error };
  if (!PRODUCT_ID.test(id)) return { ok: false, error: "La prenda no es válida." };

  const { data, error } = await auth.supabase
    .from("products")
    .delete()
    .eq("id", id)
    .select("images");

  if (error || !data || data.length === 0) {
    console.error(error?.message);
    return { ok: false, error: "No se pudo eliminar la prenda." };
  }

  const images = data.flatMap((row) =>
    Array.isArray(row.images)
      ? row.images.filter(
          (image): image is string => typeof image === "string" && IMAGE_PATH.test(image),
        )
      : [],
  );

  if (images.length > 0) {
    const { error: storageError } = await auth.supabase.storage.from(BUCKET).remove(images);
    if (storageError) console.error(storageError.message);
  }

  refreshCatalog();
  return { ok: true };
}
