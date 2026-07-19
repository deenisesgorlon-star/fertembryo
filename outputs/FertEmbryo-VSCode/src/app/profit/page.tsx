import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "FertEmbryo Profit5",
  description: "Profit5: embrião comercial meio-sangue Angus para resultados reproduzíveis, eficiência produtiva e maior rentabilidade.",
};

const pillars = [
  { number: "1", title: "Ganho de peso", text: "Animais com maior potencial de crescimento e carcaças mais pesadas.", icon: "↗" },
  { number: "2", title: "Eficiência alimentar", text: "Melhor conversão alimentar: mais quilos produzidos com menor custo.", icon: "◒" },
  { number: "3", title: "Desempenho", text: "Genética selecionada para alta performance do nascimento ao abate.", icon: "◴" },
  { number: "4", title: "Padronização de lote", text: "Mais uniformidade, facilitando o manejo e agregando valor à arroba.", icon: "●●" },
  { number: "5", title: "Retorno financeiro", text: "Mais produtividade, menos custo e maior rentabilidade para o seu negócio.", icon: "$" },
];

const reasons = [
  "Genética Angus de alta qualidade comprovada em campo",
  "Embriões produzidos com tecnologia e rigor técnico",
  "Mais previsibilidade nos resultados",
  "Ideal para sistemas de cria, recria e terminação",
  "Atende às exigências do mercado e do frigorífico",
];

export default function ProfitPage() {
  return <main className="bg-[#041426] text-white">
    <section className="relative min-h-[650px] overflow-hidden border-b border-[#b98132]/50">
      <Image src="/images/hero-home.webp" alt="Rebanho Angus FertEmbryo Profit5" fill priority className="object-cover object-[63%_center] opacity-75" sizes="100vw" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#03101f] via-[#041426]/95 to-[#041426]/15" />
      <div className="container-site relative flex min-h-[650px] items-center py-20">
        <div className="max-w-2xl">
          <p className="text-lg font-semibold tracking-wide text-[#d79a43]">FertEmbryo</p>
          <h1 className="font-serif text-7xl font-bold leading-none sm:text-8xl">Profit<span className="text-[#d79a43]">5</span></h1>
          <p className="mt-6 text-xl font-bold uppercase tracking-[.12em] text-[#dfa24d]">Genética que transforma potencial em lucro.</p>
          <div className="mt-6 h-px w-24 bg-[#d79a43]" />
          <p className="mt-7 max-w-xl text-lg leading-8 text-white/80">FertEmbryo Profit5 é o embrião comercial meio-sangue Angus que entrega o que o produtor mais precisa: <strong className="text-[#e5ad5b]">resultados reproduzíveis e lucrativos.</strong></p>
          <div className="mt-8 inline-flex items-center gap-4 rounded border border-[#b98132] bg-[#041426]/80 px-6 py-4 backdrop-blur-sm"><span className="text-3xl text-[#d79a43]">♉</span><div><strong className="block uppercase tracking-wider">Meio-sangue Angus</strong><span className="text-sm text-white/65">Rusticidade do Nelore com a performance Angus.</span></div></div>
        </div>
      </div>
    </section>

    <section className="container-site py-20">
      <div className="text-center"><p className="text-sm font-bold uppercase tracking-[.2em] text-[#d79a43]">Máximo resultado</p><h2 className="mt-3 font-serif text-4xl font-bold sm:text-5xl">Profit5 — cinco pilares</h2><div className="mx-auto mt-5 h-px w-20 bg-[#d79a43]" /></div>
      <div className="mt-12 grid overflow-hidden rounded border border-[#9c6c2c]/60 sm:grid-cols-2 lg:grid-cols-5">
        {pillars.map((pillar) => <article key={pillar.number} className="border-b border-[#9c6c2c]/50 p-6 last:border-0 sm:border-r lg:border-b-0">
          <div className="flex items-center justify-between text-[#dfa24d]"><span className="font-serif text-5xl font-bold">{pillar.number}</span><span className="grid size-12 place-items-center rounded-full border border-[#b98132] text-lg font-bold">{pillar.icon}</span></div>
          <h3 className="mt-7 min-h-14 text-lg font-bold uppercase leading-6">{pillar.title}</h3>
          <p className="mt-3 text-sm leading-6 text-white/65">{pillar.text}</p>
        </article>)}
      </div>
    </section>

    <section className="border-y border-[#9c6c2c]/40 bg-[#061a31] py-20">
      <div className="container-site grid items-center gap-12 lg:grid-cols-[1fr_.8fr_1fr]">
        <div><p className="text-sm font-bold uppercase tracking-[.15em] text-[#d79a43]">Por que escolher</p><h2 className="mt-3 font-serif text-4xl font-bold">FertEmbryo Profit5?</h2><ul className="mt-7 space-y-4">{reasons.map((reason) => <li key={reason} className="flex gap-3 text-sm leading-6 text-white/75"><span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full border border-[#d79a43] text-xs text-[#d79a43]">✓</span>{reason}</li>)}</ul></div>
        <div className="relative mx-auto aspect-[3/4] w-full max-w-xs overflow-hidden rounded-t-full border border-[#b98132]"><Image src="/images/hero-home.webp" alt="Animal da genética Profit5" fill className="object-cover object-center" sizes="320px" /><div className="absolute inset-0 bg-gradient-to-t from-[#041426] via-transparent to-transparent" /><p className="absolute inset-x-5 bottom-7 text-center font-serif text-3xl font-bold">Mais quilos.<br/><span className="text-white/90">Menos custo.</span><br/><span className="text-[#dfa24d]">Mais lucro.</span></p></div>
        <div className="rounded border border-[#b98132] p-7"><p className="text-sm font-bold uppercase tracking-[.15em] text-[#d79a43]">Do campo ao resultado</p><div className="mt-7 grid grid-cols-4 gap-2 text-center text-xs text-white/65">{[["♉","Genética superior"],["◉","Embriões de qualidade"],["♉","Bezerros uniformes"],["$","Lucro para você"]].map(([icon,label], index) => <div key={label} className="relative"><span className="mx-auto grid size-12 place-items-center rounded-full border border-[#b98132] text-xl text-[#dfa24d]">{icon}</span><span className="mt-3 block leading-4">{label}</span>{index < 3 && <span className="absolute -right-2 top-4 text-[#d79a43]">›</span>}</div>)}</div><blockquote className="mt-8 rounded bg-[#d9a253] p-6 font-serif text-lg leading-7 text-[#041426]">“Com FertEmbryo Profit5 você investe em genética e colhe resultados que fazem a diferença no fim do ciclo.”</blockquote></div>
      </div>
    </section>

    <section className="container-site py-20 text-center"><p className="text-sm font-bold uppercase tracking-[.2em] text-[#d79a43]">A genética que entrega resultado no seu bolso</p><h2 className="mx-auto mt-4 max-w-3xl font-serif text-4xl font-bold sm:text-5xl">Leve mais resultados para a sua fazenda.</h2><p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-white/65">Converse com nossa equipe e descubra como a genética Profit5 pode se encaixar no seu sistema de produção.</p><Link href="/contato?produto=profit5" className="mt-8 inline-block bg-[#d79a43] px-8 py-4 font-bold text-[#041426] hover:bg-[#efb967]">Falar com nossa equipe</Link></section>
  </main>;
}
