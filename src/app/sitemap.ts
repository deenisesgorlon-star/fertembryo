import type { MetadataRoute } from "next";
import { getProducts } from "@/services/catalog";
import { SITE_URL } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const routes = [
    { path: "", priority: 1, changeFrequency: "weekly" as const },
    { path: "/semen", priority: 0.9, changeFrequency: "daily" as const },
    { path: "/embrioes", priority: 0.9, changeFrequency: "daily" as const },
    { path: "/animais", priority: 0.9, changeFrequency: "daily" as const },
    { path: "/g5", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/profit", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/sobre", priority: 0.6, changeFrequency: "monthly" as const },
    { path: "/contato", priority: 0.5, changeFrequency: "monthly" as const },
  ];
  const products = await getProducts();
  return [
    ...routes.map(({ path, ...route }) => ({ url: `${SITE_URL}${path}`, lastModified: now, ...route })),
    ...products.map((product) => ({ url: `${SITE_URL}/catalogo/${product.slug}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.7 })),
  ];
}
