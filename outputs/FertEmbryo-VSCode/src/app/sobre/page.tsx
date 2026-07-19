import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Quem Somos",
  description: "Conheça a FertEmbryo, plataforma que conecta pecuaristas às melhores soluções em genética bovina de corte e leite.",
};

const principles = [
  { title: "Seleção técnica", text: "Materiais escolhidos por desempenho produtivo, fertilidade e evolução genética." },
  { title: "Resultados no campo", text: "Soluções voltadas à produtividade, eficiência e rentabilidade dos rebanhos." },
  { title: "Relações de confiança", text: "Segurança, transparência e proximidade em cada oportunidade apresentada." },
];

export default function SobrePage() {
  return <main>
    <section className="bg-[#071b33] py-20 text-white sm:py-28">
      <div className="container-site">
        <p className="eyebrow">Nossa essência</p>
        <h1 className="mt-4 max-w-4xl font-serif text-5xl font-bold sm:text-7xl">Quem Somos</h1>
        <p className="mt-6 max-w-3xl text-xl leading-9 text-white/70">Conectamos pecuaristas às melhores soluções em genética bovina.</p>
      </div>
    </section>

    <section className="container-site grid gap-14 py-20 lg:grid-cols-[.65fr_1.35fr] lg:py-28">
      <div>
        <p className="eyebrow">FertEmbryo</p>
        <h2 className="mt-4 font-serif text-4xl font-bold leading-tight text-[#071b33]">Genética selecionada para transformar resultados.</h2>
        <div className="gold-line mt-6" />
      </div>
      <div className="space-y-6 text-lg leading-8 text-slate-600">
        <p>A FertEmbryo nasceu com o propósito de conectar pecuaristas às melhores soluções em genética bovina, oferecendo um portfólio cuidadosamente selecionado de sêmen, embriões e animais geneticamente superiores.</p>
        <p>Trabalhamos com foco em produtividade, eficiência e rentabilidade, reunindo materiais genéticos de alta qualidade para atender diferentes sistemas de produção, sempre buscando agregar valor ao rebanho e maximizar os resultados no campo.</p>
        <p>Nossa seleção é baseada em critérios técnicos, desempenho produtivo, fertilidade, qualidade de carcaça, habilidade materna e características que contribuem para a evolução genética dos rebanhos de corte e leite.</p>
        <p>Mais do que comercializar genética, buscamos oferecer segurança, transparência e confiança em cada negociação, aproximando o produtor das melhores oportunidades do mercado.</p>
        <p className="font-semibold text-[#071b33]">Na FertEmbryo, acreditamos que investir em genética é investir no futuro da pecuária.</p>
      </div>
    </section>

    <section className="bg-[#f7f5ef] py-20">
      <div className="container-site grid gap-6 md:grid-cols-3">
        {principles.map((principle, index) => <article key={principle.title} className="border-t-2 border-[#c9a45c] bg-white p-7 shadow-sm">
          <span className="font-serif text-4xl text-[#c9a45c]/60">0{index + 1}</span>
          <h2 className="mt-6 font-serif text-2xl font-bold text-[#071b33]">{principle.title}</h2>
          <p className="mt-3 leading-7 text-slate-600">{principle.text}</p>
        </article>)}
      </div>
    </section>

    <section className="bg-[#0d3159] py-20 text-center text-white">
      <div className="container-site">
        <p className="text-sm font-bold uppercase tracking-[.25em] text-[#d8b66f]">FertEmbryo</p>
        <h2 className="mt-4 font-serif text-4xl font-bold sm:text-5xl">Genética que Gera Resultado.</h2>
        <Link href="/contato" className="mt-8 inline-block bg-[#c9a45c] px-8 py-4 font-bold text-[#071b33] hover:bg-[#e0bf79]">Fale com nossa equipe</Link>
      </div>
    </section>
  </main>;
}
