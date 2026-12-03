import {
  IMAGE_PATH,
  MAX_IMAGE_BYTES,
  MAX_IMAGES,
  SIZES,
} from "@/lib/constants";
import type { ProductDraft } from "@/lib/types";

export function parsePrice(value: string) {
  const cleaned = value.trim().replace(/\s/g, "").replace(",", ".");
  if (!/^\d+(\.\d{1,2})?$/.test(cleaned)) return null;
  const price = Number(cleaned);
  if (!Number.isFinite(price) || price > 99999999.99) return null;
  return price;
}

export function imageFileMeta(file: File) {
  const type = file.type === "image/jpg" ? "image/jpeg" : file.type;
  if (type === "image/jpeg") return { ext: "jpg" as const, contentType: "image/jpeg" };
  if (type === "image/png") return { ext: "png" as const, contentType: "image/png" };
  if (type === "image/webp") return { ext: "webp" as const, contentType: "image/webp" };

  const name = file.name.toLowerCase();
  if (name.endsWith(".jpg") || name.endsWith(".jpeg")) {
    return { ext: "jpg" as const, contentType: "image/jpeg" };
  }
  if (name.endsWith(".png")) return { ext: "png" as const, contentType: "image/png" };
  if (name.endsWith(".webp")) return { ext: "webp" as const, contentType: "image/webp" };
  return null;
}

export function validateImageFile(file: File) {
  if (file.size <= 0) return "El archivo está vacío.";
  if (file.size > MAX_IMAGE_BYTES) return "Cada fotografía debe pesar 5 MB o menos.";
  if (!imageFileMeta(file)) {
    return "Usa fotografías JPEG, PNG o WebP. En iPhone, exporta la foto como JPEG.";
  }
  return null;
}

export function normalizeProductDraft(
  input: ProductDraft,
): { data: ProductDraft } | { error: string } {
  const name = input.name.trim();
  const description = input.description.trim();
  const color = input.color.trim();

  if (!name) return { error: "Escribe el nombre de la prenda." };
  if (name.length > 120) return { error: "El nombre admite hasta 120 caracteres." };
  if (description.length > 4000) {
    return { error: "La descripción admite hasta 4000 caracteres." };
  }
  if (color.length > 60) return { error: "El color admite hasta 60 caracteres." };
  if (typeof input.is_active !== "boolean") {
    return { error: "La visibilidad no es válida." };
  }
  if (
    typeof input.price !== "number" ||
    !Number.isFinite(input.price) ||
    input.price < 0 ||
    input.price > 99999999.99
  ) {
    return { error: "Indica un precio válido en pesos mexicanos." };
  }

  const price = Math.round(input.price * 100) / 100;
  const sizes = SIZES.filter((size) => input.sizes.includes(size));

  if (!Array.isArray(input.images) || input.images.length > MAX_IMAGES) {
    return { error: `Puedes guardar hasta ${MAX_IMAGES} fotografías.` };
  }

  const images: string[] = [];
  for (const image of input.images) {
    if (typeof image !== "string" || !IMAGE_PATH.test(image) || images.includes(image)) {
      return { error: "Hay una fotografía con una ruta no válida." };
    }
    images.push(image);
  }

  return {
    data: {
      name,
      description,
      price,
      color,
      sizes: [...sizes],
      images,
      is_active: input.is_active,
    },
  };
}
