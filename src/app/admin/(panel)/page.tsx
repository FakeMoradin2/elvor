import { ProductManager } from "@/components/admin/product-manager";
import { getManageableProducts } from "@/lib/products";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const { products, error } = await getManageableProducts();
  return <ProductManager initialProducts={products} loadError={error} />;
}
