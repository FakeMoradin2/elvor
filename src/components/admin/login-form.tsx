"use client";

import { useActionState } from "react";
import { signInAction } from "@/lib/actions/auth";

export function LoginForm({ forbidden }: { forbidden: boolean }) {
  const [state, action, pending] = useActionState(signInAction, null);
  const message = state?.error ?? (forbidden ? "Esta cuenta no tiene permisos de administración." : null);

  return (
    <form action={action} className="mt-10 flex flex-col gap-7">
      <label className="block">
        <span className="text-[11px] tracking-[0.18em] text-stone uppercase">Correo</span>
        <input
          name="email"
          type="email"
          autoComplete="username"
          required
          className="mt-2 w-full border-b border-sand bg-transparent py-3 text-base outline-none focus:border-ink"
        />
      </label>
      <label className="block">
        <span className="text-[11px] tracking-[0.18em] text-stone uppercase">Contraseña</span>
        <input
          name="password"
          type="password"
          autoComplete="current-password"
          required
          minLength={6}
          className="mt-2 w-full border-b border-sand bg-transparent py-3 text-base outline-none focus:border-ink"
        />
      </label>
      {message ? <p className="text-sm">{message}</p> : null}
      <button
        type="submit"
        disabled={pending}
        className="h-12 bg-ink text-[11px] tracking-[0.2em] text-paper uppercase disabled:opacity-40"
      >
        {pending ? "Entrando" : "Entrar"}
      </button>
    </form>
  );
}
