"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";

const links = [["/", "Home"], ["/semen", "Sêmen"], ["/embrioes", "Embriões"], ["/animais", "Animais"], ["/profit", "FertEmbryo Profit"], ["/sobre", "Sobre"], ["/contato", "Contato"]];

export function Header() {
  const [open, setOpen] = useState(false);
  return <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 text-[#071b33] shadow-sm backdrop-blur">
    <div className="container-site flex h-24 items-center justify-between">
      <Link href="/" className="relative block h-[74px] w-[235px] overflow-hidden" aria-label="FertEmbryo — página inicial">
        <Image src="/brand/fertembryo-logo.png" alt="FertEmbryo Genética Bovina" fill priority className="object-contain" sizes="235px" />
      </Link>
      <nav className="hidden items-center gap-7 lg:flex" aria-label="Navegação principal">
        {links.map(([href, label]) => <Link key={href} href={href} className="text-sm font-medium text-[#18304c] hover:text-[#b58532]">{label}</Link>)}
        <Link href="/admin" className="rounded-sm border border-[#b98b3d] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#8e6728] hover:bg-[#c9a45c] hover:text-[#071b33]">Área administrativa</Link>
      </nav>
      <button className="lg:hidden" onClick={() => setOpen(!open)} aria-label="Abrir menu">{open ? <XMarkIcon className="size-7"/> : <Bars3Icon className="size-7"/>}</button>
    </div>
    {open && <nav className="container-site flex flex-col gap-4 border-t border-slate-200 py-5 lg:hidden">{links.map(([href, label]) => <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>)}<Link href="/admin">Área administrativa</Link></nav>}
  </header>;
}
