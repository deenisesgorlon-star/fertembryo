import { products } from "@/data/products";
import type { ProductKind } from "@/types/catalog";

// Único ponto de acesso aos dados: substitua esta implementação por um
// repositório Supabase/Firebase sem alterar as páginas ou os componentes.
export async function getProducts(kind?: ProductKind) {
  return kind ? products.filter((product) => product.kind === kind) : products;
}

export async function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug) ?? null;
}

export async function getFeaturedProducts() {
  return products.filter((product) => product.featured);
}
