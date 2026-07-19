import type { Product } from "@/types/catalog";
export const QUOTE_CART_KEY = "fertembryo.quote-cart.v1";
export type QuoteCartItem = Pick<Product, "id" | "slug" | "name" | "kind" | "breed" | "image">;
export function loadQuoteCart(): QuoteCartItem[] { if (typeof window === "undefined") return []; try { return JSON.parse(window.localStorage.getItem(QUOTE_CART_KEY) ?? "[]") as QuoteCartItem[]; } catch { return []; } }
export function addToQuoteCart(product: Product) { const current = loadQuoteCart(); if (!current.some((item) => item.id === product.id)) current.push({ id: product.id, slug: product.slug, name: product.name, kind: product.kind, breed: product.breed, image: product.image }); window.localStorage.setItem(QUOTE_CART_KEY, JSON.stringify(current)); window.dispatchEvent(new CustomEvent("fertembryo:quote-updated")); }
export function removeFromQuoteCart(id: string) { window.localStorage.setItem(QUOTE_CART_KEY, JSON.stringify(loadQuoteCart().filter((item) => item.id !== id))); window.dispatchEvent(new CustomEvent("fertembryo:quote-updated")); }
