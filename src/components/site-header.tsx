"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { InstagramIcon } from "@/components/instagram-icon";
import { INSTAGRAM_URL } from "@/lib/constants";

const links = [
  { href: "#inicio", label: "Inicio" },
  { href: "#coleccion", label: "Colección" },
  { href: "#contacto", label: "Contacto" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-sand bg-paper">
      <div className="mx-auto grid h-16 max-w-7xl grid-cols-[1fr_auto_1fr] items-center px-4 md:h-20 md:px-8">
        <nav className="hidden items-center gap-7 md:flex" aria-label="Principal">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[11px] tracking-[0.18em] uppercase transition-colors hover:text-stone"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          className="flex size-11 items-center justify-center justify-self-start md:hidden"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X strokeWidth={1.5} /> : <Menu strokeWidth={1.5} />}
        </button>
        <a
          href="#inicio"
          className="font-display text-lg tracking-[0.16em] sm:text-2xl sm:tracking-[0.2em]"
          onClick={() => setOpen(false)}
        >
          ELVOR SHOP
        </a>
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noreferrer"
          aria-label="Instagram de ELVOR SHOP"
          className="flex size-11 items-center justify-center justify-self-end"
        >
          <InstagramIcon />
        </a>
      </div>
      {open ? (
        <nav
          className="fixed inset-x-0 top-16 bottom-0 z-40 bg-paper px-6 py-12 md:hidden"
          aria-label="Móvil"
        >
          <ul className="flex flex-col gap-7">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="font-display text-5xl"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
