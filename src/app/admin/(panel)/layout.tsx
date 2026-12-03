import type { Metadata } from "next";
import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { signOutAction } from "@/lib/actions/auth";
import { getAdminContext } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Administración",
  robots: { index: false, follow: false },
};

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const { userId, isAdmin } = await getAdminContext();
  if (!userId) redirect("/admin/login");
  if (!isAdmin) redirect("/admin/login?error=forbidden");

  return (
    <div className="min-h-full bg-ivory">
      <header className="sticky top-0 z-30 border-b border-sand bg-ivory">
        <div className="mx-auto flex h-16 max-w-3xl items-center justify-between px-4">
          <p className="font-display text-2xl tracking-[0.14em]">ELVOR SHOP</p>
          <form action={signOutAction}>
            <button type="submit" className="text-[11px] tracking-[0.16em] uppercase">
              Cerrar sesión
            </button>
          </form>
        </div>
      </header>
      <div className="mx-auto max-w-3xl px-4 py-8 md:py-12">{children}</div>
    </div>
  );
}
