import type { Metadata } from "next";
import Link from "next/link";
import { LoginForm } from "@/components/admin/login-form";

export const metadata: Metadata = {
  title: "Entrar",
  robots: { index: false, follow: false },
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const params = await searchParams;

  return (
    <main className="flex min-h-full items-center bg-ivory px-5 py-16">
      <div className="mx-auto w-full max-w-md">
        <p className="font-display text-3xl tracking-[0.14em]">ELVOR SHOP</p>
        <h1 className="mt-10 font-display text-6xl leading-none">Entrar</h1>
        <LoginForm forbidden={params.error === "forbidden"} />
        <Link
          href="/"
          className="mt-8 inline-block text-[11px] tracking-[0.16em] text-stone uppercase"
        >
          Volver a la tienda
        </Link>
      </div>
    </main>
  );
}
