import { existsSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import { Reveal } from "@/components/reveal";

export function Hero() {
  const hasPhoto = existsSync(path.join(process.cwd(), "public/images/hero.webp"));

  return (
    <section id="inicio" className="relative overflow-hidden bg-ivory">
      <div className="relative min-h-[calc(100svh-4rem)] md:min-h-[calc(100svh-5rem)]">
        {hasPhoto ? (
          <Image
            src="/images/hero.webp"
            alt=""
            fill
            preload
            sizes="100vw"
            className="object-cover"
          />
        ) : (
          <div className="absolute inset-0 overflow-hidden bg-ivory" aria-hidden="true">
            <p className="absolute top-[16%] left-1/2 w-max -translate-x-1/2 font-display text-[32vw] leading-none tracking-[-0.075em] text-ink">
              ELVOR
            </p>
          </div>
        )}
        <div className="absolute inset-x-4 bottom-6 md:inset-x-auto md:bottom-12 md:left-10 md:w-[23rem] lg:left-16">
          <Reveal>
            <div className="bg-paper px-6 py-7 md:px-8 md:py-9">
              <h1 className="font-display text-[2.6rem] leading-none tracking-[0.04em]">
                ELVOR SHOP
              </h1>
              <p className="mt-4 font-display text-2xl italic leading-tight">
                Beyond the ordinary.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-stone">
                Estilo que trasciende lo cotidiano.
              </p>
              <a
                href="#coleccion"
                className="mt-7 inline-flex h-12 items-center bg-ink px-6 text-[11px] tracking-[0.2em] text-paper uppercase transition-colors duration-300 hover:bg-[#2a2a2a]"
              >
                Explorar colección
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
