"use client";

import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ProductImage } from "@/components/product-image";
import { formatPrice } from "@/lib/format";
import { SIZES } from "@/lib/constants";
import { consultationLink } from "@/lib/site";
import type { Product } from "@/lib/types";

export function ProductDialog({
  product,
  whatsappNumber,
  onClose,
}: {
  product: Product;
  whatsappNumber: string;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [photo, setPhoto] = useState(0);
  const [size, setSize] = useState<string | null>(null);
  const sizes = SIZES.filter((item) => product.sizes.includes(item));
  const needsSize = sizes.length > 0;
  const ready = !needsSize || size !== null;
  const link = consultationLink(whatsappNumber, product.name, size);
  const current = product.images[photo] ?? product.images[0];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.showModal();
    return () => {
      if (dialog.open) dialog.close();
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="catalog-dialog"
      aria-labelledby="product-title"
      onClose={onClose}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="h-full overflow-y-auto md:overflow-hidden">
        <div className="md:grid md:h-full md:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          <div className="relative bg-ivory">
            <div className="relative aspect-[4/5] md:h-full md:aspect-auto">
              {current ? (
                <ProductImage
                  path={current}
                  alt={product.name}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  preload
                />
              ) : (
                <div className="absolute inset-0 flex items-end p-8">
                  <p className="font-display text-5xl">{product.name}</p>
                </div>
              )}
            </div>
            {product.images.length > 1 ? (
              <div className="flex gap-2 overflow-x-auto p-3">
                {product.images.map((image, index) => (
                  <button
                    key={image}
                    type="button"
                    aria-label={`Fotografía ${index + 1}`}
                    onClick={() => setPhoto(index)}
                    className={`relative h-16 w-[3.2rem] shrink-0 bg-paper ${
                      index === photo ? "outline outline-1 outline-ink" : ""
                    }`}
                  >
                    <ProductImage path={image} alt="" sizes="52px" />
                  </button>
                ))}
              </div>
            ) : null}
          </div>
          <div className="relative px-5 py-8 md:overflow-y-auto md:px-10 md:py-12">
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar"
              className="absolute top-4 right-4 flex size-11 items-center justify-center"
            >
              <X strokeWidth={1.5} />
            </button>
            <p className="text-[11px] tracking-[0.2em] text-stone uppercase">ELVOR SHOP</p>
            <h2 id="product-title" className="mt-4 font-display text-5xl leading-none">
              {product.name}
            </h2>
            <p className="mt-5 text-lg">{formatPrice(product.price)}</p>
            {product.description ? (
              <p className="mt-6 max-w-md text-sm leading-relaxed whitespace-pre-wrap text-stone">
                {product.description}
              </p>
            ) : null}
            <dl className="mt-8 grid grid-cols-[5.5rem_1fr] gap-y-3 text-sm">
              <dt className="text-stone">Color</dt>
              <dd>{product.color || "—"}</dd>
              <dt className="text-stone">Tallas</dt>
              <dd>{sizes.length > 0 ? sizes.join(" · ") : "—"}</dd>
            </dl>
            {sizes.length > 0 ? (
              <div className="mt-8">
                <p className="text-[11px] tracking-[0.18em] text-stone uppercase">
                  Selecciona una talla
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {sizes.map((item) => {
                    const selected = size === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setSize(item)}
                        className={`h-11 min-w-11 px-3 text-xs tracking-[0.12em] ${
                          selected
                            ? "bg-ink text-paper"
                            : "border border-sand text-ink"
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : null}
            <a
              href={ready ? link.href : undefined}
              target={ready ? "_blank" : undefined}
              rel={ready ? "noreferrer" : undefined}
              aria-disabled={!ready}
              onClick={(event) => {
                if (!ready) event.preventDefault();
              }}
              className={`mt-8 flex h-12 items-center justify-center text-[11px] tracking-[0.2em] uppercase ${
                ready ? "bg-ink text-paper" : "cursor-not-allowed bg-sand text-ink"
              }`}
            >
              {link.label}
            </a>
            {!ready ? (
              <p className="mt-3 text-xs text-stone">Selecciona una talla para consultar.</p>
            ) : !whatsappNumber ? (
              <p className="mt-3 text-xs text-stone">
                WhatsApp todavía no está configurado. La consulta se abre en Instagram.
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </dialog>
  );
}
