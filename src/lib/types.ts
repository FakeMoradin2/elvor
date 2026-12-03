export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  color: string;
  sizes: string[];
  images: string[];
  is_active: boolean;
  created_at: string;
};

export type ProductDraft = {
  name: string;
  description: string;
  price: number;
  color: string;
  sizes: string[];
  images: string[];
  is_active: boolean;
};

export type ProductRow = {
  id: string;
  name: string;
  description: string | null;
  price: number | string;
  color: string | null;
  sizes: string[] | null;
  images: string[] | null;
  is_active: boolean;
  created_at: string;
};

export type SaveResult =
  | { ok: true; product: Product; warning: string | null }
  | { ok: false; error: string };

export type MutationResult = { ok: true } | { ok: false; error: string };
