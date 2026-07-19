import type { GeneticEvaluation, Product, ProductKind } from "@/types/catalog";

type ProductRow = {
  id: string; slug: string; name: string; kind: ProductKind; category: string; breed: string;
  description: string; pedigree: string; image_url: string; video_url: string | null;
  pdf_url: string | null; rating: number | string; featured: boolean;
  attributes: Record<string, string> | null;
  genetic_evaluations?: Array<{ program: string; trait: string; value: string }>;
};

function configuration(admin = false) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? process.env.SUPABASE_URL;
  const key = admin
    ? process.env.SUPABASE_SECRET_KEY
    : process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return null;
  return { url: url.replace(/\/$/, ""), key };
}

export function isSupabaseConfigured(admin = false) { return configuration(admin) !== null; }

export async function supabaseRequest<T>(path: string, init: RequestInit = {}, admin = false): Promise<T> {
  const config = configuration(admin);
  if (!config) throw new Error("Supabase não configurado.");
  const response = await fetch(`${config.url}${path}`, {
    ...init,
    headers: { apikey: config.key, Authorization: `Bearer ${config.key}`, "Content-Type": "application/json", ...init.headers },
    cache: "no-store",
  });
  if (!response.ok) throw new Error((await response.text()) || `Erro Supabase ${response.status}`);
  if (response.status === 204) return undefined as T;
  return response.json() as Promise<T>;
}

export function rowToProduct(row: ProductRow): Product {
  const records: GeneticEvaluation[] = row.genetic_evaluations ?? [];
  const geneticEvaluations = Object.fromEntries([...new Set(records.map((item) => item.program))].map((program) => [program, `${records.filter((item) => item.program === program).length} avaliações`]));
  return { id: row.id, slug: row.slug, name: row.name, kind: row.kind, category: row.category, breed: row.breed,
    description: row.description, pedigree: row.pedigree, image: row.image_url, videoUrl: row.video_url ?? undefined,
    pdfUrl: row.pdf_url ?? undefined, rating: Number(row.rating), featured: row.featured, attributes: row.attributes ?? {},
    geneticEvaluations, geneticEvaluationRecords: records };
}

export function productToRow(product: Product) {
  return { slug: product.slug, name: product.name, kind: product.kind, category: product.category, breed: product.breed,
    description: product.description, pedigree: product.pedigree, image_url: product.image, video_url: product.videoUrl || null,
    pdf_url: product.pdfUrl || null, rating: product.rating, featured: product.featured ?? false, attributes: product.attributes };
}

export type { ProductRow };
