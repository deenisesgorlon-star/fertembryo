import type { Product } from "@/types/catalog";

export const LOCAL_CATALOG_KEY = "fertembryo.catalog.v1";

export function loadLocalCatalog(fallback: Product[]): Product[] {
  if (typeof window === "undefined") return fallback;
  try {
    const saved = window.localStorage.getItem(LOCAL_CATALOG_KEY);
    return saved ? JSON.parse(saved) as Product[] : fallback;
  } catch {
    return fallback;
  }
}

export function saveLocalCatalog(products: Product[]) {
  window.localStorage.setItem(LOCAL_CATALOG_KEY, JSON.stringify(products));
  window.dispatchEvent(new CustomEvent("fertembryo:catalog-updated"));
}

export function slugifyProductName(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}
