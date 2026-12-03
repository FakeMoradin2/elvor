"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ProductForm } from "@/components/admin/product-form";
import { deleteProduct, setProductVisibility } from "@/lib/actions/products";
import { formatPrice, formatSizes } from "@/lib/format";
import { productImageUrl } from "@/lib/images";
import type { Product } from "@/lib/types";

export function ProductManager({
  initialProducts,
  loadError,
}: {
  initialProducts: Product[];
  loadError: string | null;
}) {
  const router = useRouter();
  const [products, setProducts] = useState(initialProducts);
  const [source, setSource] = useState(initialProducts);
  const [mode, setMode] = useState<"list" | "form">("list");
  const [editing, setEditing] = useState<Product | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(loadError);
  const [pendingId, setPendingId] = useState<string | null>(null);
  const [pendingDelete, setPendingDelete] = useState<Product | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  if (source !== initialProducts) {
    setSource(initialProducts);
    setProducts(initialProducts);
  }

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (pendingDelete && !dialog.open) dialog.showModal();
    if (!pendingDelete && dialog.open) dialog.close();
  }, [pendingDelete]);

  function openCreate() {
    setEditing(null);
    setNotice(null);
    setError(null);
    setMode("form");
  }

  function openEdit(product: Product) {
    setEditing(product);
    setNotice(null);
    setError(null);
    setMode("form");
  }

  function onSaved(product: Product, warning: string | null) {
    setProducts((current) => {
      const exists = current.some((item) => item.id === product.id);
      if (!exists) return [product, ...current];
      return current.map((item) => (item.id === product.id ? product : item));
    });
    setMode("list");
    setEditing(null);
    setNotice(warning ?? "Prenda guardada.");
    router.refresh();
  }

  async function toggleVisibility(product: Product) {
    setPendingId(product.id);
    setError(null);
    const result = await setProductVisibility(product.id, !product.is_active);
    setPendingId(null);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setProducts((current) =>
      current.map((item) =>
        item.id === product.id ? { ...item, is_active: !product.is_active } : item,
      ),
    );
    router.refresh();
  }

  async function confirmDelete() {
    if (!pendingDelete) return;
    const id = pendingDelete.id;
    setPendingId(id);
    setError(null);
    const result = await deleteProduct(id);
    setPendingId(null);
    setPendingDelete(null);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setProducts((current) => current.filter((item) => item.id !== id));
    setNotice("Prenda eliminada.");
    router.refresh();
  }

  if (mode === "form") {
    return (
      <ProductForm
        key={editing?.id ?? "new"}
        product={editing}
        onCancel={() => setMode("list")}
        onSaved={onSaved}
      />
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <h2 className="font-display text-4xl leading-none">Prendas</h2>
        <button
          type="button"
          onClick={openCreate}
          className="h-11 bg-ink px-4 text-[11px] tracking-[0.16em] text-paper uppercase"
        >
          Agregar producto
        </button>
      </div>
      {notice ? <p className="mt-6 text-sm">{notice}</p> : null}
      {error ? <p className="mt-6 text-sm">{error}</p> : null}

      {products.length === 0 ? (
        <p className="mt-16 max-w-md font-display text-3xl leading-tight">
          Todavía no hay prendas. Agrégalas cuando tengas las fotografías.
        </p>
      ) : (
        <ul className="mt-8">
          {products.map((product) => {
            const cover = product.images[0];
            return (
              <li key={product.id} className="flex gap-3 border-b border-sand py-4">
                <div className="relative h-24 w-16 shrink-0 bg-sand/40">
                  {cover ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={productImageUrl(cover)}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  ) : null}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="truncate text-sm">{product.name}</h3>
                    <p className="shrink-0 text-sm">{formatPrice(product.price)}</p>
                  </div>
                  <p className="mt-1 text-xs text-stone">
                    {product.color || "—"} · {formatSizes(product.sizes)}
                  </p>
                  <p className="mt-1 text-[11px] tracking-[0.14em] text-stone uppercase">
                    {product.is_active ? "Visible" : "Oculta"}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-[11px] tracking-[0.16em] uppercase">
                    <button type="button" onClick={() => openEdit(product)}>
                      Editar
                    </button>
                    <button
                      type="button"
                      disabled={pendingId === product.id}
                      onClick={() => toggleVisibility(product)}
                    >
                      {product.is_active ? "Ocultar" : "Mostrar"}
                    </button>
                    <button type="button" onClick={() => setPendingDelete(product)}>
                      Eliminar
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      <dialog
        ref={dialogRef}
        className="w-[min(100%-2rem,28rem)] border-0 bg-paper p-6 text-ink"
        onClose={() => setPendingDelete(null)}
      >
        <h3 className="font-display text-4xl leading-none">Eliminar prenda</h3>
        <p className="mt-4 text-sm text-stone">
          Se eliminará {pendingDelete?.name} y sus fotografías. Esta acción no se puede deshacer.
        </p>
        <div className="mt-8 flex gap-3">
          <button
            type="button"
            onClick={() => setPendingDelete(null)}
            className="h-11 flex-1 border border-ink text-[11px] tracking-[0.16em] uppercase"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={confirmDelete}
            disabled={pendingId !== null}
            className="h-11 flex-1 bg-ink text-[11px] tracking-[0.16em] text-paper uppercase disabled:opacity-40"
          >
            Eliminar
          </button>
        </div>
      </dialog>
    </div>
  );
}
