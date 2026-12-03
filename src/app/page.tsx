import { Catalog } from "@/components/catalog";
import { Contact } from "@/components/contact";
import { Hero } from "@/components/hero";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getActiveProducts } from "@/lib/products";
import { getWhatsappNumber } from "@/lib/site";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [{ products, error }, whatsappNumber] = await Promise.all([
    getActiveProducts(),
    Promise.resolve(getWhatsappNumber()),
  ]);

  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Catalog products={products} error={error} whatsappNumber={whatsappNumber} />
        <Contact whatsappNumber={whatsappNumber} />
      </main>
      <SiteFooter whatsappNumber={whatsappNumber} />
    </>
  );
}
