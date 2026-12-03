export const SIZES = ["XS", "S", "M", "L", "XL", "XXL"] as const;

export type Size = (typeof SIZES)[number];

export const BUCKET = "product-images";

export const MAX_IMAGES = 12;

export const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

export const INSTAGRAM_URL = "https://www.instagram.com/elvo_rshop/";

export const IMAGE_PATH =
  /^products\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(jpg|jpeg|png|webp)$/i;

export const PRODUCT_ID =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
