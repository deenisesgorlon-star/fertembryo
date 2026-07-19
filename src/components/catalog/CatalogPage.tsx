import type { ProductKind } from "@/types/catalog";
import { getProducts } from "@/services/catalog";
import { CatalogClient } from "./CatalogClient";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { animalTaxonomy, embryoTaxonomy, semenTaxonomy } from "@/data/taxonomy";
export async function CatalogPage({ kind, title, intro }: { kind: ProductKind; title: string; intro: string }) { const products = await getProducts(kind); const taxonomy = kind === "semen" ? semenTaxonomy : kind === "embriao" ? embryoTaxonomy : animalTaxonomy; return <main><section className="bg-[#071b33] py-20 text-white"><div className="container-site"><p className="eyebrow">Catálogo FertEmbryo</p><h1 className="mt-3 font-serif text-5xl font-bold md:text-6xl">{title}</h1><p className="mt-5 max-w-2xl text-lg leading-8 text-white/65">{intro}</p></div></section><section className="container-site py-20"><SectionHeading eyebrow="Seleção genética" title={`Explore ${title.toLowerCase()}`}/><div className="mt-10"><CatalogClient products={products} kind={kind} taxonomy={taxonomy}/></div></section></main> }
