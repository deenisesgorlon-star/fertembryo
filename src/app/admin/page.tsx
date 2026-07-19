import type { Metadata } from "next";
import Image from "next/image";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { AdminLoginForm } from "@/components/admin/AdminLoginForm";
import { ADMIN_COOKIE_NAME, verifyAdminSession } from "@/lib/admin-auth";

export const metadata: Metadata = {
  title: "Área Administrativa",
  description: "Acesso exclusivo ao painel administrativo FertEmbryo.",
  robots: { index: false, follow: false },
};

function LockIcon({ className = "size-5" }: { className?: string }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className}><rect x="5" y="10" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="1.7"/><path d="M8.5 10V7.5a3.5 3.5 0 0 1 7 0V10M12 14v2.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/></svg>;
}

export default async function Page() {
  const cookieStore = await cookies();
  if (verifyAdminSession(cookieStore.get(ADMIN_COOKIE_NAME)?.value)) redirect("/admin/painel");

  return (
    <main className="relative isolate min-h-[calc(100vh-108px)] overflow-hidden bg-[#041326] text-white">
      <div className="absolute inset-0 -z-30 bg-[radial-gradient(circle_at_72%_38%,rgba(41,103,157,.35),transparent_34%),radial-gradient(circle_at_22%_80%,rgba(198,141,83,.12),transparent_28%),linear-gradient(135deg,#031225_0%,#0a3157_55%,#071c34_100%)]" />
      <div className="absolute inset-0 -z-20 opacity-[.08] [background-image:linear-gradient(rgba(211,162,101,.25)_1px,transparent_1px),linear-gradient(90deg,rgba(109,171,220,.2)_1px,transparent_1px)] [background-size:74px_74px]" />
      <div className="absolute left-[8%] top-[18%] -z-10 size-1.5 rounded-full bg-[#e5b66f] shadow-[0_0_16px_5px_rgba(229,182,111,.3)]" />
      <div className="absolute bottom-[22%] left-[44%] -z-10 size-1 rounded-full bg-[#8fc7ed] shadow-[0_0_14px_4px_rgba(143,199,237,.25)]" />
      <div className="absolute right-[9%] top-[13%] -z-10 size-1 rounded-full bg-[#e5b66f]/80 shadow-[0_0_13px_4px_rgba(229,182,111,.24)]" />
      <div className="absolute left-0 top-[24%] -z-10 h-px w-[38%] bg-gradient-to-r from-transparent via-[#d5a65d]/30 to-transparent" />
      <div className="absolute bottom-[18%] right-0 -z-10 h-px w-[45%] bg-gradient-to-r from-transparent via-[#72add5]/25 to-transparent" />

      <div className="absolute inset-y-0 right-0 -z-10 hidden w-[53%] overflow-hidden lg:block">
        <Image src="/images/sobre/quem-somos.webp" alt="" fill priority className="object-cover object-right opacity-25 animate-[adminBrandIn_1.2s_ease-out_both]" sizes="53vw" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#061a31] via-[#061a31]/45 to-[#061a31]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#041326]/75 via-transparent to-[#041326]/30" />
      </div>

      <div className="absolute right-[15%] top-1/2 -z-10 hidden size-[430px] -translate-y-1/2 rounded-full border border-[#d9a35e]/10 lg:block" />
      <div className="absolute right-[19%] top-1/2 -z-10 hidden -translate-y-1/2 text-[#dca969]/[.07] lg:block">
        <LockIcon className="size-72" />
      </div>

      <div className="container-site grid min-h-[calc(100vh-108px)] items-center py-16 lg:grid-cols-[.95fr_1.05fr]">
        <section className="relative w-full max-w-[520px] animate-[adminCardIn_.75s_ease-out_both] rounded-[24px] border border-[#d8a65f]/30 bg-[#071d35]/70 p-7 shadow-[0_30px_90px_rgba(0,0,0,.38),inset_0_1px_0_rgba(255,255,255,.08)] backdrop-blur-xl sm:p-10">
          <div className="mx-auto flex size-20 items-center justify-center rounded-full border border-[#efc276]/60 bg-gradient-to-br from-[#d49a45] via-[#f0c777] to-[#a86729] text-[#07172b] shadow-[0_12px_34px_rgba(216,166,85,.3),0_0_30px_rgba(231,180,102,.12)]">
            <LockIcon className="size-9" />
          </div>

          <div className="mt-7 text-center">
            <p className="text-xs font-bold uppercase tracking-[.26em] text-[#e1ad62]">Acesso restrito</p>
            <h1 className="mt-3 font-serif text-4xl font-bold text-white">Área Administrativa</h1>
            <p className="mx-auto mt-4 max-w-sm text-sm leading-6 text-white/62">Acesso exclusivo para gerenciamento do catálogo FertEmbryo.</p>
          </div>

          <AdminLoginForm />

          <p className="mt-6 text-center text-xs leading-5 text-white/38">Sessão protegida e acesso exclusivo para usuários autorizados.</p>
        </section>

        <div aria-hidden="true" />
      </div>

      <footer className="absolute inset-x-0 bottom-0 pb-5 text-center text-xs tracking-wide text-white/38">© FertEmbryo • Sistema Administrativo • Acesso exclusivo para usuários autorizados</footer>
    </main>
  );
}
