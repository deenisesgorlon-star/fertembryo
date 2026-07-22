"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { QuoteCartLink } from "./QuoteCartLink";

const links = [["/", "Home"], ["/semen", "Sêmen"], ["/embrioes", "Embriões"], ["/animais", "Animais"], ["/profit", "FertEmbryo Profit"], ["/g5", "FertEmbryo G5"], ["/sobre", "Sobre"], ["/contato", "Contato"]];

export function Header() {
  const pathname = usePathname();

  return <HeaderContent key={pathname} />;
}

function HeaderContent() {
  const [open, setOpen] = useState(false);
  return <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 text-[#071b33] shadow-sm backdrop-blur"><div className="mx-auto grid h-28 w-[min(1420px,calc(100%-2rem))] grid-cols-[auto_1fr_auto] items-center gap-7"><Link href="/" className="relative block h-[92px] w-[300px] shrink-0 overflow-hidden" aria-label="FertEmbryo — página inicial"><Image src="/brand/fertembryo-logo.png" alt="FertEmbryo Genética Bovina" fill priority className="scale-[1.48] object-contain" sizes="300px" /></Link><nav className="hidden items-center justify-center gap-5 xl:flex" aria-label="Navegação principal">{links.map(([href, label]) => <Link key={href} href={href} className="whitespace-nowrap text-[13px] font-semibold text-[#18304c] hover:text-[#b58532]">{label}</Link>)}</nav><div className="hidden items-center gap-5 xl:flex"><QuoteCartLink /><Link href="/admin" className="whitespace-nowrap rounded-lg border border-[#b98b3d] px-4 py-3 text-[11px] font-bold uppercase tracking-wider text-[#8e6728] hover:bg-[#c9a45c] hover:text-[#071b33]">Área administrativa</Link></div><button className="col-start-3 grid size-11 place-items-center rounded-lg border border-slate-200 xl:hidden" onClick={() => setOpen(!open)} aria-label="Abrir menu">{open ? <XMarkIcon className="size-7" /> : <Bars3Icon className="size-7" />}</button></div>{open && <nav className="mx-auto grid w-[min(1420px,calc(100%-2rem))] gap-1 border-t border-slate-200 py-4 xl:hidden">{links.map(([href, label]) => <Link key={href} href={href} onClick={() => setOpen(false)} className="rounded-lg px-4 py-3 font-semibold hover:bg-slate-50">{label}</Link>)}<div className="mt-2 flex flex-wrap items-center gap-5 border-t border-slate-100 px-4 pt-5"><QuoteCartLink onClick={() => setOpen(false)} /><Link href="/admin" onClick={() => setOpen(false)} className="rounded-lg border border-[#b98b3d] px-4 py-3 text-xs font-bold uppercase tracking-wider text-[#8e6728]">Área administrativa</Link></div></nav>}</header>;
}
