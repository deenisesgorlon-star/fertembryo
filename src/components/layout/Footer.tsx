"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRightIcon, ChatBubbleLeftRightIcon, LockClosedIcon } from "@heroicons/react/24/outline";

const catalogLinks = [
  ["/semen", "Sêmen"],
  ["/embrioes", "Embriões"],
  ["/animais", "Animais"],
  ["/profit", "FertEmbryo Profit5"],
  ["/g5", "FertEmbryo G5"],
];

const institutionalLinks = [
  ["/sobre", "Quem somos"],
  ["/contato", "Contato"],
];

export function Footer() {
  const pathname = usePathname();

  return <footer className="bg-[#041426] text-white/70">
    {pathname !== "/contato" && <section className="border-y border-[#c9a45c]/35 bg-[#0b2b4e]">
      <div className="container-site flex flex-col justify-between gap-6 py-9 md:flex-row md:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-[.22em] text-[#d8b66f]">FertEmbryo</p>
          <h2 className="mt-2 font-serif text-3xl font-bold text-white sm:text-4xl">Genética que Gera Resultado.</h2>
        </div>
        <Link href="/contato" className="inline-flex self-start items-center gap-3 bg-[#c9a45c] px-7 py-4 text-sm font-bold text-[#041426] hover:bg-[#e0bf79]">
          Falar com nossa equipe <ArrowRightIcon className="size-5" />
        </Link>
      </div>
    </section>}

    <div className="container-site grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.35fr_.8fr_.8fr_1fr]">
      <div>
        <Link href="/" className="relative block h-[78px] w-[255px] overflow-hidden rounded-sm bg-white" aria-label="FertEmbryo — página inicial">
          <Image src="/brand/fertembryo-logo.png" alt="FertEmbryo Genética Bovina" fill className="scale-[1.45] object-contain" sizes="255px" />
        </Link>
        <p className="mt-5 max-w-sm text-sm leading-6">Conectamos pecuaristas a uma seleção criteriosa de genética bovina para produtividade, eficiência e resultados consistentes no campo.</p>
      </div>

      <nav aria-label="Catálogo no rodapé">
        <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-white">Catálogo</h3>
        <ul className="space-y-3 text-sm">{catalogLinks.map(([href, label]) => <li key={href}><Link href={href} className="hover:text-[#d8b66f]">{label}</Link></li>)}</ul>
      </nav>

      <nav aria-label="Institucional no rodapé">
        <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-white">Institucional</h3>
        <ul className="space-y-3 text-sm">{institutionalLinks.map(([href, label]) => <li key={href}><Link href={href} className="hover:text-[#d8b66f]">{label}</Link></li>)}</ul>
      </nav>

      <div>
        <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-white">Atendimento</h3>
        <div className="flex gap-3"><ChatBubbleLeftRightIcon className="mt-0.5 size-6 shrink-0 text-[#d8b66f]" /><p className="text-sm leading-6">Envie sua mensagem pelo formulário. Nossa equipe retornará com as informações solicitadas.</p></div>
        <Link href="/contato" className="mt-5 inline-block text-sm font-bold text-[#d8b66f] hover:text-white">Acessar atendimento →</Link>
      </div>
    </div>

    <div className="border-t border-white/10">
      <div className="container-site flex flex-col justify-between gap-4 py-6 text-xs sm:flex-row sm:items-center">
        <p>© {new Date().getFullYear()} FertEmbryo. Todos os direitos reservados.</p>
        <Link href="/admin" className="inline-flex items-center gap-2 hover:text-[#d8b66f]"><LockClosedIcon className="size-4" /> Área administrativa</Link>
      </div>
    </div>
  </footer>;
}
