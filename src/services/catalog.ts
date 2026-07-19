import { products } from "@/data/products";
import type { ProductKind } from "@/types/catalog";
import { isSupabaseConfigured, rowToProduct, supabaseRequest, type ProductRow } from "@/lib/supabase-catalog";

// Único ponto de acesso aos dados: substitua esta implementação por um
// repositório Supabase/Firebase sem alterar as páginas ou os componentes.
export async function getProducts(kind?: ProductKind) {
  if (isSupabaseConfigured()) {
    try {
      const filter = kind ? `&kind=eq.${kind}` : "";
      const rows = await supabaseRequest<ProductRow[]>(`/rest/v1/products?select=*,genetic_evaluations(program,trait,value)${filter}&order=created_at.desc`);
      return rows.map(rowToProduct);
    } catch (error) { console.error("Falha ao carregar catálogo do Supabase:", error); }
  }
  return kind ? products.filter((product) => product.kind === kind) : products;
}

export async function getProductBySlug(slug: string) {
  const catalog = await getProducts();
  return catalog.find((product) => product.slug === slug) ?? null;
}

export async function getFeaturedProducts() {
  const catalog = await getProducts();
  return catalog.filter((product) => product.featured);
}
