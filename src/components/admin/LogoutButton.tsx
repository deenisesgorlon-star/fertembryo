"use client";

export function LogoutButton() {
  return <form action="/api/admin/logout" method="post"><button type="submit" className="rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-bold text-white/80 hover:border-[#dfa661]/50 hover:bg-[#dfa661]/10 hover:text-white">Sair do painel</button></form>;
}
