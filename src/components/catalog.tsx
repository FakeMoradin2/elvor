"use client";

import { useMemo, useState } from "react";
import { ProductCard } from "@/components/product-card";
import { ProductDialog } from "@/components/product-dialog";
import { Reveal } from "@/components/reveal";
import { SIZES } from "@/lib/constants";
import type { Product } from "@/lib/types";

function normalize(value: string) {
  return value
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .trim();
}

export function Catalog({
  products,
  error,
  whatsappNumber,
}: {
  products: Product[];
  error: string | null;
  whatsappNumber: string;
}) {
  const [query, setQuery] = useState("");
  const [size, setSize] = useState<string | null>(null);
  const [selected, setSelected] = useState<Product | null>(null);

  const availableSizes = useMemo(
    () => SIZES.filter((item) => products.some((product) => product.sizes.includes(item))),
    [products],
  );

  const visible = useMemo(() => {
    const term = normalize(query);
    return products.filter((product) => {
      const matchesName = !term || normalize(product.name).includes(term);
      const matchesSize = !size || product.sizes.includes(size);
      return matchesName && matchesSize;
    });
  }, [products, query, size]);

  return (
    <section id="coleccion" className="bg-paper">
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
        <Reveal>
          <p className="text-[11px] tracking-[0.22em] text-stone uppercase">Catálogo</p>
          <h2 className="mt-3 font-display text-5xl leading-none md:text-6xl">Colección</h2>
        </Reveal>

        {error ? (
          <p className="mt-12 max-w-md text-sm text-stone">{error}</p>
        ) : products.length === 0 ? (
          <div className="mt-16 max-w-lg">
            <p className="font-display text-4xl leading-tight">La colección está en camino.</p>
            <p className="mt-4 text-sm text-stone">
              Las prendas aparecerán aquí cuando se publiquen.
            </p>
          </div>
        ) : (
          <>
            <div className="mt-12 flex flex-col gap-8 border-b border-sand pb-6 md:flex-row md:items-end md:justify-between">
              <label className="block w-full max-w-md">
                <span className="text-[11px] tracking-[0.18em] text-stone uppercase">Buscar</span>
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Nombre de la prenda"
                  className="mt-2 w-full border-b border-sand bg-transparent py-3 text-base outline-none placeholder:text-sand focus:border-ink"
                />
              </label>
              {availableSizes.length > 0 ? (
                <div>
                  <p className="text-[11px] tracking-[0.18em] text-stone uppercase">Talla</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <button
                      type="button"
                      aria-pressed={size === null}
                      onClick={() => setSize(null)}
                      className={`h-10 px-3 text-[11px] tracking-[0.14em] uppercase ${
                        size === null ? "bg-ink text-paper" : "border border-sand"
                      }`}
                    >
                      Todas
                    </button>
                    {availableSizes.map((item) => (
                      <button
                        key={item}
                        type="button"
                        aria-pressed={size === item}
                        onClick={() => setSize(item)}
                        className={`h-10 min-w-10 px-3 text-xs ${
                          size === item ? "bg-ink text-paper" : "border border-sand"
                        }`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
            <p className="mt-6 text-xs tracking-[0.14em] text-stone uppercase">
              {visible.length} {visible.length === 1 ? "prenda" : "prendas"}
            </p>
            {visible.length === 0 ? (
              <p className="py-16 text-sm text-stone">
                No hay prendas con ese nombre o esa talla.
              </p>
            ) : (
              <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-12 md:grid-cols-3 md:gap-x-5 md:gap-y-16 lg:grid-cols-4">
                {visible.map((product, index) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    eager={index < 4}
                    onOpen={setSelected}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </div>
      {selected ? (
        <ProductDialog
          product={selected}
          whatsappNumber={whatsappNumber}
          onClose={() => setSelected(null)}
        />
      ) : null}
    </section>
  );
}
