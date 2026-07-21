import Image from "next/image";
import Link from "next/link";
import { HomeCatalogCategories } from "@/components/home/HomeCatalogCategories";
import { HomeProgramHighlights } from "@/components/home/HomeProgramHighlights";
import { FertilizeHighlight } from "@/components/home/FertilizeHighlight";

export default async function Home() {
  return <main>
    <section className="relative min-h-[680px] overflow-hidden bg-[#071b33] text-white"><Image src="/images/hero-home.webp" alt="" fill priority className="hidden scale-110 object-cover opacity-35 blur-sm md:block" sizes="100vw" aria-hidden="true" /><Image src="/images/hero-home.webp" alt="Touros Nelore e Brangus de genética selecionada em uma fazenda ao pôr do sol" fill priority className="opacity-75 md:hidden" style={{ objectFit: "cover", objectPosition: "50% center" }} sizes="100vw" /><Image src="/images/hero-home.webp" alt="" fill priority className="hidden origin-right object-contain object-right md:block md:scale-[.88]" sizes="75vw" aria-hidden="true" /><div className="absolute inset-0 bg-gradient-to-b from-[#031225]/45 via-[#071b33]/55 to-[#031225]/95 md:bg-gradient-to-r md:from-[#031225] md:via-[#071b33]/85 md:to-transparent" /><div className="absolute inset-0 bg-gradient-to-t from-[#041426]/45 via-transparent to-transparent" /><div className="container-site relative flex min-h-[680px] items-center"><div className="max-w-[560px] py-20"><p className="eyebrow drop-shadow">Genética bovina de alta performance</p><h1 className="mt-5 font-serif text-5xl font-bold leading-[1.05] drop-shadow-lg sm:text-6xl">O futuro do seu rebanho começa com a escolha certa.</h1><p className="mt-6 max-w-lg text-lg leading-8 text-white/85 drop-shadow">Sêmen, embriões e animais selecionados para transformar potencial genético em resultado no campo.</p><div className="mt-9 flex flex-wrap gap-4"><Link href="/semen" className="bg-[#c9a45c] px-7 py-4 text-sm font-bold text-[#071b33] hover:bg-[#e0bf79]">Explorar catálogo</Link><Link href="/contato" className="border border-white/70 bg-[#071b33]/20 px-7 py-4 text-sm font-bold backdrop-blur-sm hover:bg-white hover:text-[#071b33]">Falar com especialista</Link></div></div></div></section>
    <HomeCatalogCategories />
    <HomeProgramHighlights />
    <FertilizeHighlight />
  </main>;
}
export const dynamic = "force-dynamic";
