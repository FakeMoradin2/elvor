import { INSTAGRAM_URL } from "@/lib/constants";
import { Reveal } from "@/components/reveal";

export function Contact({ whatsappNumber }: { whatsappNumber: string }) {
  const whatsapp = whatsappNumber ? `https://wa.me/${whatsappNumber}` : null;

  return (
    <section id="contacto" className="bg-ivory">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 md:grid-cols-2 md:px-8 md:py-32">
        <Reveal>
          <p className="text-[11px] tracking-[0.22em] text-stone uppercase">Contacto</p>
          <h2 className="mt-4 font-display text-5xl leading-none md:text-7xl">ELVOR SHOP</h2>
        </Reveal>
        <Reveal delay={0.08} className="flex flex-col justify-end gap-5">
          <p className="max-w-sm text-sm leading-relaxed text-stone">
            Escríbenos para consultar una prenda o una talla.
          </p>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noreferrer"
            className="w-fit text-sm underline decoration-sand underline-offset-4"
          >
            Instagram
          </a>
          {whatsapp ? (
            <a
              href={whatsapp}
              target="_blank"
              rel="noreferrer"
              className="w-fit text-sm underline decoration-sand underline-offset-4"
            >
              WhatsApp
            </a>
          ) : null}
        </Reveal>
      </div>
    </section>
  );
}
