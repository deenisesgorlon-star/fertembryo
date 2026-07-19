import Image from "next/image";
import Link from "next/link";
import { StarIcon } from "@heroicons/react/20/solid";
import type { Product } from "@/types/catalog";
import { kindLabels } from "@/lib/format";
import { AddToQuoteButton } from "./AddToQuoteButton";

export function ProductCard({ product }: { product: Product }) {
  const href = `/catalogo/${product.slug}`;
  const evaluations = Object.entries(product.geneticEvaluations ?? {}).slice(0, 2);
  return <article className="group overflow-hidden border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"><Link href={href} className="relative block aspect-[4/3] overflow-hidden bg-slate-100"><Image src={product.image} alt={`${product.name}, ${product.breed}`} fill className="object-cover transition duration-500 group-hover:scale-105" sizes="(max-width: 768px) 100vw, 33vw" /><span className="absolute left-4 top-4 bg-[#071b33] px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white">{kindLabels[product.kind]}</span></Link><div className="p-6"><div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#a27d37]"><span>{product.breed}</span><span className="flex items-center gap-1 text-slate-600"><StarIcon className="size-4 text-[#c9a45c]" />{product.rating.toFixed(1)}</span></div><h3 className="mt-3 font-serif text-2xl font-bold text-[#071b33]"><Link href={href}>{product.name}</Link></h3><p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-600">{product.description}</p>{evaluations.length > 0 && <div className="mt-4 flex flex-wrap gap-2">{evaluations.map(([program, result]) => <span key={program} className="rounded border border-[#c9a45c]/35 bg-[#c9a45c]/8 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-[#76551f]">{program}: {result}</span>)}</div>}<div className="mt-5 flex flex-wrap items-center justify-between gap-3"><Link href={href} className="text-xs font-bold uppercase tracking-widest text-[#0d3159]">Ver detalhes →</Link><AddToQuoteButton product={product} compact /></div></div></article>;
}
