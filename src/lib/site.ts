import { INSTAGRAM_URL } from "@/lib/constants";

export function siteUrl() {
  const raw = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  try {
    return new URL(raw);
  } catch {
    return new URL("http://localhost:3000");
  }
}

export function getWhatsappNumber() {
  return (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, "");
}

export function consultationLink(
  whatsappNumber: string,
  name: string,
  size: string | null,
) {
  const digits = whatsappNumber.replace(/\D/g, "");
  const detail = size ? `${name} en talla ${size}` : name;
  const text = `Hola, quiero consultar ${detail}.`;

  if (!digits) {
    return {
      href: INSTAGRAM_URL,
      label: "Consultar en Instagram",
    };
  }

  return {
    href: `https://wa.me/${digits}?text=${encodeURIComponent(text)}`,
    label: "Consultar por WhatsApp",
  };
}
