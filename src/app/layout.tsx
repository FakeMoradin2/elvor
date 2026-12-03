import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { existsSync } from "node:fs";
import path from "node:path";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});

export const viewport: Viewport = {
  themeColor: "#F5F3EF",
  width: "device-width",
  initialScale: 1,
};

export function generateMetadata(): Metadata {
  const hero = existsSync(path.join(process.cwd(), "public/images/hero.webp"));
  return {
    metadataBase: siteUrl(),
    title: {
      default: "ELVOR SHOP",
      template: "%s · ELVOR SHOP",
    },
    description: "Beyond the ordinary. Estilo que trasciende lo cotidiano.",
    openGraph: {
      title: "ELVOR SHOP",
      description: "Beyond the ordinary. Estilo que trasciende lo cotidiano.",
      locale: "es_MX",
      type: "website",
      siteName: "ELVOR SHOP",
      url: "/",
      images: hero ? [{ url: "/images/hero.webp", alt: "ELVOR SHOP" }] : undefined,
    },
  };
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${cormorant.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-paper font-sans text-ink">{children}</body>
    </html>
  );
}
