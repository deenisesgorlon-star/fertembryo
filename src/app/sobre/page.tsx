import type { Metadata } from "next";
import Image from "next/image";
import { createSeoMetadata } from "@/lib/seo";

export const metadata: Metadata = createSeoMetadata({
  title: "FertEmbryo: especialistas em genética bovina",
  description: "Conheça a FertEmbryo, plataforma que conecta pecuaristas às melhores soluções em genética bovina de corte e leite.",
  path: "/sobre",
  keywords: ["FertEmbryo", "genética bovina", "melhoramento genético", "pecuária"],
});

const principles = [
  { title: "Seleção Técnica", text: "Portfólio formado por genética rigorosamente selecionada, priorizando desempenho, fertilidade e rentabilidade.", icon: "/images/sobre/valores/selecao-tecnica.png" },
  { title: "Resultados no Campo", text: "Soluções desenvolvidas para aumentar produtividade, eficiência alimentar e retorno financeiro.", icon: "/images/sobre/valores/resultados-campo.png" },
  { title: "Relações de Confiança", text: "Atendimento próximo, transparente e comprometido com resultados de longo prazo.", icon: "/images/sobre/valores/relacoes-confianca.png" },
  { title: "Suporte Especializado", text: "Acompanhamento técnico e comercial para ajudar na escolha da genética ideal para cada sistema de produção.", icon: "/images/sobre/valores/suporte-especializado.png" },
];

export default function SobrePage() {
  return <main>
    <section className="relative overflow-hidden bg-[#071b33] py-20 text-white sm:py-28">
      <div className="absolute inset-y-0 right-0 w-full md:w-[58%]">
        <Image src="/images/sobre/quem-somos.webp" alt="Embrião bovino e animais de genética selecionada FertEmbryo" fill priority className="object-cover object-top" sizes="(max-width: 768px) 100vw, 58vw" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-[#071b33] via-[#071b33]/95 to-[#071b33]/15" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#071b33]/45 via-transparent to-transparent" />
      <div className="container-site relative">
        <h1 className="max-w-4xl font-serif text-5xl font-bold sm:text-7xl">Quem Somos</h1>
        <p className="mt-6 max-w-2xl text-xl font-semibold leading-9 text-white/90">Selecionamos genética que gera mais desempenho,<br />eficiência e rentabilidade.</p>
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

    <section className="bg-[#eef2f5] py-24">
      <div className="container-site">
        <div className="text-center">
          <p className="eyebrow">Nossa Essência</p>
          <h2 className="mt-4 font-serif text-4xl font-bold text-[#071b33] sm:text-5xl">Por que escolher a FertEmbryo?</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-600">Tecnologia, seleção e confiança para transformar genética em resultados.</p>
          <div className="mx-auto mt-6 h-px w-16 bg-[#c9a45c]" />
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {principles.map((principle) => <article key={principle.title} className="min-h-[430px] rounded-2xl border border-[#c9a45c]/40 bg-gradient-to-b from-[#0d3159] to-[#061a31] p-8 shadow-md transition duration-300 hover:-translate-y-1.5 hover:border-[#d8b66f] hover:shadow-2xl">
          <span className="relative block size-28 overflow-hidden rounded-full border border-[#c9a45c]/60 bg-[#071b33] shadow-md"><Image src={principle.icon} alt={`Ícone ${principle.title}`} fill className="object-cover" sizes="112px" /></span>
          <div className="mt-7 h-px w-12 bg-[#c9a45c]" />
          <h2 className="mt-5 font-serif text-2xl font-bold text-white">{principle.title}</h2>
          <p className="mt-3 leading-7 text-white/70">{principle.text}</p>
        </article>)}
        </div>

        <div className="relative mt-16 h-[420px] overflow-hidden rounded-2xl border border-[#c9a45c]/50 shadow-xl">
          <Image src="/images/sobre/quem-somos.webp" alt="Embrião bovino, Nelore e Angus representando a genética FertEmbryo" fill className="object-cover object-top" sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#041426]/80 via-[#041426]/35 to-[#041426]/15" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#041426]/80 via-transparent to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-8 sm:p-12">
            <p className="eyebrow">FertEmbryo</p>
            <h2 className="mt-3 max-w-3xl font-serif text-4xl font-bold text-white sm:text-5xl">Transformando genética em produtividade.</h2>
          </div>
        </div>
      </div>
    </section>

  </main>;
}
