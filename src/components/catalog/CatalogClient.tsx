"use client";
import { useEffect, useMemo, useState } from "react";
import type { Product, ProductKind } from "@/types/catalog";
import { ProductCard } from "./ProductCard";
import { loadLocalCatalog } from "@/services/local-catalog";

export function CatalogClient({ products, kind, taxonomy }: { products: Product[]; kind: ProductKind; taxonomy?: Record<string, string[]> }) {
  const [catalog, setCatalog] = useState(products);
  useEffect(() => {
    const refresh = () => setCatalog(loadLocalCatalog(products).filter((product) => product.kind === kind));
    refresh(); window.addEventListener("fertembryo:catalog-updated", refresh); return () => window.removeEventListener("fertembryo:catalog-updated", refresh);
  }, [products, kind]);
  const [category, setCategory] = useState(""); const [breed, setBreed] = useState("");
  const categories = taxonomy ? [...new Set([...Object.keys(taxonomy), ...catalog.map((p) => p.category)])] : [...new Set(catalog.map((p) => p.category))];
  const breeds = taxonomy
    ? category ? (taxonomy[category] ?? [...new Set(catalog.filter((p) => p.category === category).map((p) => p.breed))]) : [...new Set([...Object.values(taxonomy).flat(), ...catalog.map((p) => p.breed)])]
    : [...new Set(catalog.filter((p) => !category || p.category === category).map((p) => p.breed))];
  const visible = useMemo(() => catalog.filter((p) => (!category || p.category === category) && (!breed || p.breed === breed)), [catalog, category, breed]);
  return <><div className="mb-10 grid gap-4 border border-slate-200 bg-slate-50 p-5 sm:grid-cols-2"><label className="text-xs font-bold uppercase tracking-widest text-slate-600">Categoria<select value={category} onChange={(e) => { setCategory(e.target.value); setBreed(""); }} className="mt-2 block w-full border border-slate-300 bg-white p-3 text-sm font-normal normal-case tracking-normal"><option value="">Todas as categorias</option>{categories.map((item) => <option key={item}>{item}</option>)}</select></label><label className="text-xs font-bold uppercase tracking-widest text-slate-600">Raça<select value={breed} onChange={(e) => setBreed(e.target.value)} className="mt-2 block w-full border border-slate-300 bg-white p-3 text-sm font-normal normal-case tracking-normal"><option value="">Todas as raças</option>{breeds.map((item) => <option key={item}>{item}</option>)}</select></label></div><p className="mb-5 text-sm text-slate-500">{visible.length} {visible.length === 1 ? "resultado" : "resultados"}</p><div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">{visible.map((product) => <ProductCard key={product.id} product={product}/>)}</div>{visible.length === 0 && <div className="py-20 text-center text-slate-500">Nenhum item encontrado para essa combinação.</div>}</>;
}
