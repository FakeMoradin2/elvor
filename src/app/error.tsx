"use client";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="flex min-h-screen flex-col justify-center bg-ivory px-6">
      <p className="font-display text-5xl tracking-[0.08em]">ELVOR SHOP</p>
      <p className="mt-4 max-w-sm text-sm text-stone">No pudimos mostrar esta página.</p>
      <button
        type="button"
        onClick={reset}
        className="mt-8 h-12 w-fit bg-ink px-6 text-[11px] tracking-[0.2em] text-paper uppercase"
      >
        Reintentar
      </button>
    </main>
  );
}
