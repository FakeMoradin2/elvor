"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { saveProduct } from "@/lib/actions/products";
import { MAX_IMAGES, SIZES } from "@/lib/constants";
import { productImageUrl } from "@/lib/images";
import { removeUploadedImages, uploadProductImage } from "@/lib/storage";
import type { Product } from "@/lib/types";
import { parsePrice, validateImageFile } from "@/lib/validators";

type DraftImage =
  | { id: string; kind: "stored"; path: string }
  | { id: string; kind: "pending"; file: File; preview: string };

export function ProductForm({
  product,
  onCancel,
  onSaved,
}: {
  product: Product | null;
  onCancel: () => void;
  onSaved: (product: Product, warning: string | null) => void;
}) {
  const [name, setName] = useState(product?.name ?? "");
  const [description, setDescription] = useState(product?.description ?? "");
  const [price, setPrice] = useState(product ? product.price.toFixed(2) : "");
  const [color, setColor] = useState(product?.color ?? "");
  const [sizes, setSizes] = useState<string[]>(product?.sizes ?? []);
  const [visible, setVisible] = useState(product?.is_active ?? true);
  const [images, setImages] = useState<DraftImage[]>(
    () => product?.images.map((path) => ({ id: path, kind: "stored" as const, path })) ?? [],
  );
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const imagesRef = useRef(images);
  const lock = useRef(false);

  useEffect(() => {
    imagesRef.current = images;
  });

  useEffect(() => {
    return () => {
      imagesRef.current.forEach((image) => {
        if (image.kind === "pending") URL.revokeObjectURL(image.preview);
      });
    };
  }, []);

  function toggleSize(size: string) {
    setSizes((current) =>
      current.includes(size) ? current.filter((item) => item !== size) : [...current, size],
    );
  }

  function move(index: number, direction: -1 | 1) {
    const nextIndex = index + direction;
    if (nextIndex < 0 || nextIndex >= images.length) return;
    const copy = images.slice();
    const [item] = copy.splice(index, 1);
    copy.splice(nextIndex, 0, item);
    setImages(copy);
  }

  function removeImage(id: string) {
    setImages((current) => {
      const image = current.find((item) => item.id === id);
      if (image?.kind === "pending") URL.revokeObjectURL(image.preview);
      return current.filter((item) => item.id !== id);
    });
  }

  function addFiles(list: FileList | null) {
    if (!list) return;
    const next = images.slice();
    for (const file of Array.from(list)) {
      const message = validateImageFile(file);
      if (message) {
        setError(message);
        return;
      }
      if (next.length >= MAX_IMAGES) {
        setError(`Puedes subir hasta ${MAX_IMAGES} fotografías.`);
        return;
      }
      next.push({
        id: crypto.randomUUID(),
        kind: "pending",
        file,
        preview: URL.createObjectURL(file),
      });
    }
    setImages(next);
    setError(null);
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (lock.current) return;

    const parsedPrice = parsePrice(price);
    if (!name.trim()) {
      setError("Escribe el nombre de la prenda.");
      return;
    }
    if (parsedPrice === null) {
      setError("Indica un precio válido en pesos mexicanos.");
      return;
    }

    lock.current = true;
    setPending(true);
    setError(null);
    const uploaded: string[] = [];

    try {
      const ordered: string[] = [];
      let uploadedCount = 0;
      for (const image of images) {
        if (image.kind === "stored") {
          ordered.push(image.path);
          continue;
        }
        uploadedCount += 1;
        setStatus(`Subiendo fotografía ${uploadedCount}`);
        const result = await uploadProductImage(image.file);
        if ("error" in result) {
          await removeUploadedImages(uploaded);
          setError(result.error);
          return;
        }
        uploaded.push(result.path);
        ordered.push(result.path);
      }

      setStatus("Guardando");
      const saved = await saveProduct(product?.id ?? null, {
        name,
        description,
        price: parsedPrice,
        color,
        sizes,
        images: ordered,
        is_active: visible,
      });

      if (!saved.ok) {
        await removeUploadedImages(uploaded);
        setError(saved.error);
        return;
      }

      onSaved(saved.product, saved.warning);
    } catch (cause) {
      console.error(cause);
      await removeUploadedImages(uploaded);
      setError("No se pudo guardar la prenda.");
    } finally {
      lock.current = false;
      setPending(false);
      setStatus(null);
    }
  }

  return (
    <form onSubmit={onSubmit} className="mx-auto flex max-w-2xl flex-col gap-8">
      <div className="flex items-end justify-between gap-4">
        <h2 className="font-display text-4xl leading-none">
          {product ? "Editar prenda" : "Nueva prenda"}
        </h2>
        <button
          type="button"
          onClick={onCancel}
          className="text-[11px] tracking-[0.16em] uppercase"
        >
          Volver
        </button>
      </div>

      <label className="block">
        <span className="text-[11px] tracking-[0.18em] text-stone uppercase">Nombre</span>
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          maxLength={120}
          required
          className="mt-2 w-full border-b border-sand bg-transparent py-3 text-base outline-none focus:border-ink"
        />
      </label>

      <label className="block">
        <span className="text-[11px] tracking-[0.18em] text-stone uppercase">Descripción</span>
        <textarea
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          maxLength={4000}
          rows={5}
          className="mt-2 w-full resize-y border-b border-sand bg-transparent py-3 text-base outline-none focus:border-ink"
        />
      </label>

      <div className="grid gap-8 sm:grid-cols-2">
        <label className="block">
          <span className="text-[11px] tracking-[0.18em] text-stone uppercase">Precio MXN</span>
          <input
            value={price}
            onChange={(event) => setPrice(event.target.value)}
            inputMode="decimal"
            placeholder="0.00"
            className="mt-2 w-full border-b border-sand bg-transparent py-3 text-base outline-none focus:border-ink"
          />
        </label>
        <label className="block">
          <span className="text-[11px] tracking-[0.18em] text-stone uppercase">Color</span>
          <input
            value={color}
            onChange={(event) => setColor(event.target.value)}
            maxLength={60}
            className="mt-2 w-full border-b border-sand bg-transparent py-3 text-base outline-none focus:border-ink"
          />
        </label>
      </div>

      <fieldset>
        <legend className="text-[11px] tracking-[0.18em] text-stone uppercase">
          Tallas disponibles
        </legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {SIZES.map((size) => {
            const selected = sizes.includes(size);
            return (
              <button
                key={size}
                type="button"
                aria-pressed={selected}
                onClick={() => toggleSize(size)}
                className={`h-11 min-w-12 px-3 text-xs ${
                  selected ? "bg-ink text-paper" : "border border-sand"
                }`}
              >
                {size}
              </button>
            );
          })}
        </div>
      </fieldset>

      <fieldset>
        <legend className="text-[11px] tracking-[0.18em] text-stone uppercase">Visibilidad</legend>
        <div className="mt-3 flex gap-2">
          <button
            type="button"
            aria-pressed={visible}
            onClick={() => setVisible(true)}
            className={`h-11 px-4 text-[11px] tracking-[0.14em] uppercase ${
              visible ? "bg-ink text-paper" : "border border-sand"
            }`}
          >
            Visible
          </button>
          <button
            type="button"
            aria-pressed={!visible}
            onClick={() => setVisible(false)}
            className={`h-11 px-4 text-[11px] tracking-[0.14em] uppercase ${
              !visible ? "bg-ink text-paper" : "border border-sand"
            }`}
          >
            Oculta
          </button>
        </div>
      </fieldset>

      <div>
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-[11px] tracking-[0.18em] text-stone uppercase">Fotografías</p>
            <p className="mt-2 max-w-md text-xs leading-relaxed text-stone">
              JPEG, PNG o WebP. Máximo 5 MB. La primera fotografía es la principal. En iPhone,
              exporta como JPEG.
            </p>
          </div>
          <label className="inline-flex h-11 shrink-0 cursor-pointer items-center border border-ink px-4 text-[11px] tracking-[0.14em] uppercase">
            Agregar
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"
              multiple
              className="sr-only"
              onChange={(event) => {
                addFiles(event.target.files);
                event.target.value = "";
              }}
            />
          </label>
        </div>
        <ul className="mt-4">
          {images.map((image, index) => {
            const src = image.kind === "stored" ? productImageUrl(image.path) : image.preview;
            return (
              <li key={image.id} className="flex gap-3 border-b border-sand py-3">
                {/* Las previsualizaciones locales usan blob: y no pasan por next/image. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt="" className="h-24 w-[4.8rem] bg-ivory object-cover" />
                <div className="flex min-w-0 flex-1 flex-col justify-between py-1">
                  <p className="text-[11px] tracking-[0.16em] uppercase">
                    {index === 0 ? "Principal" : `Fotografía ${index + 1}`}
                  </p>
                  <div className="flex flex-wrap gap-x-4 gap-y-2 text-[11px] tracking-[0.14em] uppercase">
                    <button type="button" disabled={index === 0} onClick={() => move(index, -1)}>
                      Subir
                    </button>
                    <button
                      type="button"
                      disabled={index === images.length - 1}
                      onClick={() => move(index, 1)}
                    >
                      Bajar
                    </button>
                    <button type="button" onClick={() => removeImage(image.id)}>
                      Quitar
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      {error ? <p className="text-sm">{error}</p> : null}
      {status ? <p className="text-xs tracking-[0.14em] text-stone uppercase">{status}</p> : null}

      <button
        type="submit"
        disabled={pending}
        className="h-12 bg-ink text-[11px] tracking-[0.2em] text-paper uppercase disabled:opacity-40"
      >
        {pending ? "Guardando" : "Guardar prenda"}
      </button>
    </form>
  );
}
