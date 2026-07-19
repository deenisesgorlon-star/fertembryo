import type { Metadata } from "next";
import { products } from "@/data/products";
import { getProductBySlug } from "@/services/catalog";
import { ProductDetailClient } from "@/components/catalog/ProductDetailClient";
export function generateStaticParams() { return products.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { const product = await getProductBySlug((await params).slug); return product ? { title: product.name, description: product.description } : { title: "Produto | FertEmbryo" }; }
export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) { return <ProductDetailClient slug={(await params).slug} baseProducts={products} />; }
