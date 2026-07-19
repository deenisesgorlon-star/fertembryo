"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

function MailIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-5"><path d="M4 6.75h16v10.5H4V6.75Z" stroke="currentColor" strokeWidth="1.7"/><path d="m4.8 7.5 7.2 5.2 7.2-5.2" stroke="currentColor" strokeWidth="1.7"/></svg>;
}

function LockIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-5"><rect x="5" y="10" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="1.7"/><path d="M8.5 10V7.5a3.5 3.5 0 0 1 7 0V10M12 14v2.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/></svg>;
}

export function AdminLoginForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    const formData = new FormData(event.currentTarget);

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: formData.get("email"), password: formData.get("password") }),
      });
      const result = await response.json() as { message?: string };
      if (!response.ok) throw new Error(result.message ?? "Não foi possível entrar.");
      router.push("/admin/painel");
      router.refresh();
    } catch (loginError) {
      setError(loginError instanceof Error ? loginError.message : "Não foi possível entrar.");
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 space-y-5">
      <label className="block text-sm font-bold text-white/85">
        E-mail
        <span className="relative mt-2 block text-[#93afc8] focus-within:text-[#e3ad65]">
          <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center"><MailIcon /></span>
          <input name="email" type="email" required autoComplete="username" placeholder="seuemail@fertembryo.com.br" className="h-14 w-full rounded-xl border border-white/15 bg-[#031326]/55 pl-12 pr-4 text-white outline-none transition placeholder:text-white/28 hover:border-white/25 focus:border-[#579bd1] focus:ring-4 focus:ring-[#3683bd]/15" />
        </span>
      </label>

      <label className="block text-sm font-bold text-white/85">
        Senha
        <span className="relative mt-2 block text-[#93afc8] focus-within:text-[#e3ad65]">
          <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center"><LockIcon /></span>
          <input name="password" type="password" required autoComplete="current-password" placeholder="Digite sua senha" className="h-14 w-full rounded-xl border border-white/15 bg-[#031326]/55 pl-12 pr-4 text-white outline-none transition placeholder:text-white/28 hover:border-white/25 focus:border-[#579bd1] focus:ring-4 focus:ring-[#3683bd]/15" />
        </span>
      </label>

      {error && <p role="alert" className="rounded-lg border border-red-300/25 bg-red-950/35 px-4 py-3 text-sm text-red-100">{error}</p>}

      <button type="submit" disabled={loading} className="group flex h-14 w-full items-center justify-center gap-3 rounded-xl border border-[#ffd88e]/35 bg-gradient-to-r from-[#a8662b] via-[#d79350] to-[#b56e32] font-bold text-white shadow-[0_12px_30px_rgba(179,108,45,.28)] transition duration-300 hover:-translate-y-1 hover:brightness-110 hover:shadow-[0_17px_38px_rgba(196,126,57,.4)] disabled:cursor-wait disabled:opacity-65 disabled:hover:translate-y-0">
        {loading ? "Entrando..." : "Entrar"} <span className="text-xl transition-transform group-hover:translate-x-1">→</span>
      </button>
    </form>
  );
}
