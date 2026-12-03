import { BUCKET } from "@/lib/constants";
import { createClient } from "@/lib/supabase/client";
import { imageFileMeta, validateImageFile } from "@/lib/validators";

function uploadErrorMessage(message: string) {
  const lower = message.toLowerCase();
  if (lower.includes("mime") || lower.includes("content type")) {
    return "Usa fotografías JPEG, PNG o WebP.";
  }
  if (lower.includes("size") || lower.includes("exceeded")) {
    return "Cada fotografía debe pesar 5 MB o menos.";
  }
  if (
    lower.includes("row-level security") ||
    lower.includes("unauthorized") ||
    lower.includes("jwt") ||
    lower.includes("not authorized")
  ) {
    return "No tienes permiso para subir fotografías. Entra de nuevo.";
  }
  return "No se pudo subir la fotografía.";
}

export async function uploadProductImage(
  file: File,
): Promise<{ path: string } | { error: string }> {
  const invalid = validateImageFile(file);
  if (invalid) return { error: invalid };

  const meta = imageFileMeta(file);
  if (!meta) return { error: "Usa fotografías JPEG, PNG o WebP." };

  const path = `products/${crypto.randomUUID()}.${meta.ext}`;
  const supabase = createClient();
  const { error } = await supabase.storage.from(BUCKET).upload(path, file, {
    contentType: meta.contentType,
    cacheControl: "31536000",
    upsert: false,
  });

  if (error) return { error: uploadErrorMessage(error.message) };
  return { path };
}

export async function removeUploadedImages(paths: string[]) {
  if (paths.length === 0) return;
  const supabase = createClient();
  await supabase.storage.from(BUCKET).remove(paths);
}
