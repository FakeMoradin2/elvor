"use client";

import { useState } from "react";
import { ProductImage } from "@/components/product-image";
import { formatPrice, formatSizes } from "@/lib/format";
import type { Product } from "@/lib/types";

export function ProductCard({
  product,
  eager,
  onOpen,
}: {
  product: Product;
  eager: boolean;
  onOpen: (product: Product) => void;
}) {
  const [showSecond, setShowSecond] = useState(false);
  const cover = product.images[0];
  const alternate = product.images[1];

  return (
    <button
      type="button"
      onClick={() => onOpen(product)}
      onMouseEnter={() => setShowSecond(true)}
      onFocus={() => setShowSecond(true)}
      className="group block w-full text-left"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-ivory">
        {cover ? (
          <ProductImage
            path={cover}
            alt=""
            sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
            preload={eager}
          />
        ) : (
          <span className="absolute inset-0 flex items-end p-4 font-display text-3xl">
            {product.name}
          </span>
        )}
        {alternate && showSecond ? (
          <span className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
            <ProductImage
              path={alternate}
              alt=""
              sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
            />
          </span>
        ) : null}
      </div>
      <h3 className="mt-3 text-sm">{product.name}</h3>
      <p className="mt-1 text-sm">{formatPrice(product.price)}</p>
      <p className="mt-1 text-xs text-stone">{product.color || "—"}</p>
      <p className="mt-1 text-xs tracking-wide text-stone">{formatSizes(product.sizes)}</p>
    </button>
  );
}
