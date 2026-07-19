"use client";

import type { FormEvent } from "react";

const destinationEmail = "contato@fertilize.com.br";

export function ContactForm() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const contact = String(form.get("contact") ?? "").trim();
    const message = String(form.get("message") ?? "").trim();
    const subject = encodeURIComponent(`Contato pelo site FertEmbryo — ${name}`);
    const body = encodeURIComponent(
      `Nome: ${name}\nTelefone ou e-mail: ${contact}\n\nMensagem:\n${message}`,
    );

    window.location.href = `mailto:${destinationEmail}?subject=${subject}&body=${body}`;
  }

  return (
    <form className="space-y-5 rounded-2xl border border-white/20 bg-white p-7 text-[#071b33] shadow-2xl sm:p-9" onSubmit={handleSubmit}>
      <div><p className="eyebrow">Envie sua mensagem</p><h2 className="mt-2 font-serif text-3xl font-bold">Como podemos ajudar?</h2></div>
      <label className="block text-sm font-bold">Nome<input required name="name" autoComplete="name" className="mt-2 w-full rounded-lg border border-slate-300 bg-slate-50 p-3 font-normal outline-none focus:border-[#c9a45c] focus:ring-2 focus:ring-[#c9a45c]/20" /></label>
      <label className="block text-sm font-bold">Telefone ou e-mail<input required name="contact" className="mt-2 w-full rounded-lg border border-slate-300 bg-slate-50 p-3 font-normal outline-none focus:border-[#c9a45c] focus:ring-2 focus:ring-[#c9a45c]/20" /></label>
      <label className="block text-sm font-bold">Mensagem<textarea required name="message" rows={5} className="mt-2 w-full rounded-lg border border-slate-300 bg-slate-50 p-3 font-normal outline-none focus:border-[#c9a45c] focus:ring-2 focus:ring-[#c9a45c]/20" /></label>
      <button className="rounded-lg bg-[#071b33] px-7 py-4 font-bold text-white hover:bg-[#0d3159]">Enviar mensagem</button>
      <p className="text-xs leading-5 text-slate-500">Ao enviar, seu aplicativo de e-mail será aberto com a mensagem pronta para <strong>{destinationEmail}</strong>.</p>
    </form>
  );
}
