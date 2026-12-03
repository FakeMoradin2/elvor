import { InstagramIcon } from "@/components/instagram-icon";
import { INSTAGRAM_URL } from "@/lib/constants";

export function SiteFooter({ whatsappNumber }: { whatsappNumber: string }) {
  const year = new Date().getFullYear();
  const whatsapp = whatsappNumber
    ? `https://wa.me/${whatsappNumber}`
    : null;

  return (
    <footer className="border-t border-sand bg-paper">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-8 md:flex-row md:items-center md:justify-between md:px-8">
        <p className="font-display text-2xl tracking-[0.16em]">ELVOR SHOP</p>
        <div className="flex items-center gap-6 text-[11px] tracking-[0.16em] uppercase">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2"
          >
            <InstagramIcon className="size-4" />
            Instagram
          </a>
          {whatsapp ? (
            <a href={whatsapp} target="_blank" rel="noreferrer">
              WhatsApp
            </a>
          ) : null}
        </div>
        <p className="text-xs text-stone">© {year} ELVOR SHOP. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}
