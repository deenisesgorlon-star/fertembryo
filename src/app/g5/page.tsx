import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { G5Pillars } from "@/components/g5/G5Pillars";
import { createSeoMetadata } from "@/lib/seo";

export const metadata: Metadata = createSeoMetadata({
  title: "FertEmbryo G5: genética Nelore para matrizes",
  description: "FertEmbryo G5: genética, reposição, tecnologia, habilidade materna e avanço de geração para grandes matrizes Nelore.",
  path: "/g5",
  keywords: ["Nelore", "genética Nelore", "matrizes Nelore", "FertEmbryo G5", "habilidade materna"],
});

export default function G5Page() {
  return <main className="bg-[#05172d] text-white">
    <section className="relative min-h-[700px] overflow-hidden border-b border-[#d18d6e]/35">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_76%_42%,rgba(224,160,131,.25),transparent_30%),linear-gradient(125deg,#031225_0%,#071f3b_58%,#041529_100%)]" />
      <div className="absolute inset-y-0 right-0 hidden w-[60%] lg:block">
        <Image src="/images/g5/oficial/vaca-e-bezerro.jpg" alt="Matriz Nelore e bezerra FertEmbryo G5" fill priority className="object-cover object-center" sizes="60vw" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#05172d] via-[#05172d]/45 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#031225]/45 via-transparent to-[#031225]/15" />
      </div>
      <div className="absolute inset-0 hidden bg-[linear-gradient(90deg,#05172d_0%,#05172d_39%,rgba(5,23,45,.94)_47%,rgba(5,23,45,.35)_63%,transparent_78%)] lg:block" />
      <div className="absolute right-[9%] top-[13%] size-2 rounded-full bg-[#f5c29f] shadow-[0_0_18px_5px_rgba(245,194,159,.35)]" />
      <div className="absolute right-[38%] top-[30%] size-1.5 rounded-full bg-[#e0a083]/80 shadow-[0_0_14px_4px_rgba(224,160,131,.3)]" />
      <div className="absolute bottom-[19%] right-[4%] size-1 rounded-full bg-[#f5c29f]/80 shadow-[0_0_12px_3px_rgba(245,194,159,.25)]" />
      <div className="absolute right-[28%] top-1/2 hidden size-[520px] -translate-y-1/2 animate-spin rounded-[48%] border border-dashed border-[#e0a083]/10 lg:block [animation-duration:70s]" />
      <div className="absolute right-[36%] top-1/2 hidden h-[470px] w-24 -translate-y-1/2 rotate-12 opacity-[.07] lg:block">
        <div className="absolute inset-y-0 left-0 w-px bg-[#e0a083]" />
        <div className="absolute inset-y-0 right-0 w-px bg-[#e0a083]" />
        {[12, 25, 38, 51, 64, 77, 90].map((position) => <span key={position} className="absolute left-0 h-px w-full rotate-12 bg-[#e0a083]" style={{ top: `${position}%` }} />)}
      </div>
      <div className="container-site relative flex min-h-[700px] items-center py-20">
        <div className="relative z-10 max-w-[650px]">
          <div className="inline-flex items-center gap-5 rounded-full border border-[#e0a083]/70 bg-gradient-to-r from-[#0c2948]/90 to-[#071b34]/90 px-8 py-4 shadow-[0_14px_40px_rgba(0,0,0,.3),inset_0_0_22px_rgba(224,160,131,.08)] backdrop-blur-md"><span className="font-serif text-3xl font-bold text-[#e8ad91]">FertEmbryo G5</span><span className="text-4xl text-[#e8ad91]">♀</span></div>
          <h1 className="mt-8 max-w-[620px] font-serif text-[clamp(2.5rem,3.7vw,3.75rem)] font-bold uppercase leading-[1.08]">A genética que forma <span className="text-[#e0a083]">grandes matrizes Nelore.</span></h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-white/70">Genética direcionada à formação de fêmeas Nelore funcionais, produtivas e preparadas para conduzir a próxima geração.</p>
          <Link href="/contato?produto=g5" className="group mt-9 inline-flex items-center gap-4 rounded-xl border border-[#ffe0a3]/60 bg-gradient-to-r from-[#c98c36] via-[#f0c56b] to-[#c88a32] px-9 py-4 font-bold text-[#07172a] shadow-[0_12px_32px_rgba(211,158,62,.28),0_0_22px_rgba(240,197,107,.12)] transition duration-300 hover:scale-[1.04] hover:shadow-[0_16px_42px_rgba(224,170,65,.42),0_0_30px_rgba(240,197,107,.22)]">CONHEÇA O PROGRAMA G5 <span className="text-xl transition-transform duration-300 group-hover:translate-x-1">→</span></Link>
        </div>
      </div>
    </section>

    <G5Pillars />

    <section className="bg-[#eef1f4] py-24 text-[#05172d]">
      <div className="container-site grid items-center gap-14 lg:grid-cols-[1.1fr_.9fr]">
        <div className="relative min-h-[560px] overflow-hidden rounded-3xl shadow-2xl"><Image src="/images/g5/oficial/vaca-e-bezerro.jpg" alt="Vaca e bezerra Nelore" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 55vw" /><div className="absolute inset-0 bg-gradient-to-t from-[#05172d]/70 via-transparent to-transparent" /><p className="absolute inset-x-8 bottom-8 font-serif text-3xl font-bold text-white">Matrizes que constroem o amanhã.</p></div>
        <div>
          <p className="text-sm font-bold uppercase tracking-[.22em] text-[#ba765b]">Geração após geração</p>
          <h2 className="mt-4 font-serif text-4xl font-bold leading-tight sm:text-5xl">O futuro das matrizes Nelore começa aqui.</h2>
          <p className="mt-6 text-lg uppercase leading-9 tracking-[.1em] text-[#7d4c3a]">Genética, reposição, tecnologia, habilidade materna e avanço de geração.</p>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">O FertEmbryo G5 reúne seleção e estratégia para produzir fêmeas mais funcionais, longevas e capazes de gerar valor ao longo de toda a vida produtiva.</p>
          <Link href="/contato?produto=g5" className="mt-9 inline-block rounded-lg bg-[#071b33] px-8 py-4 font-bold text-white hover:bg-[#0d3159]">Falar com nossa equipe</Link>
        </div>
      </div>
    </section>
  </main>;
}
