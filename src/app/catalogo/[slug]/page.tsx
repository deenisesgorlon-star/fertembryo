import type { Metadata } from "next";
import { products } from "@/data/products";
import { getProductBySlug } from "@/services/catalog";
import { ProductDetailClient } from "@/components/catalog/ProductDetailClient";
import { createSeoMetadata } from "@/lib/seo";
export const dynamic = "force-dynamic";
export function generateStaticParams() { return products.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const slug = (await params).slug;
  const product = await getProductBySlug(slug);
  return product ? createSeoMetadata({
    title: `${product.name}: ${product.breed}`,
    description: product.description,
    path: `/catalogo/${product.slug}`,
    keywords: [product.name, product.breed, product.category, "genética bovina", "FertEmbryo"],
    image: product.image,
  }) : createSeoMetadata({ title: "Produto não encontrado", description: "Produto não encontrado no catálogo FertEmbryo.", path: `/catalogo/${slug}`, noIndex: true });
}
export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) { const slug = (await params).slug; const product = await getProductBySlug(slug); return <ProductDetailClient slug={slug} baseProducts={product ? [product] : []} />; }