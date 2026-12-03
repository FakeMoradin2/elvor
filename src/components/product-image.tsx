import Image from "next/image";
import { productImageUrl } from "@/lib/images";

export function ProductImage({
  path,
  alt,
  sizes,
  preload = false,
  className = "object-cover",
}: {
  path: string;
  alt: string;
  sizes: string;
  preload?: boolean;
  className?: string;
}) {
  const src = productImageUrl(path);
  if (!src) return null;

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      className={className}
      {...(preload ? { preload: true } : {})}
    />
  );
}
