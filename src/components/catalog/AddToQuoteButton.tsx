"use client";
import { useEffect, useState } from "react";
import { ShoppingCartIcon, CheckIcon } from "@heroicons/react/24/outline";
import type { Product } from "@/types/catalog";
import { addToQuoteCart, loadQuoteCart } from "@/services/quote-cart";
// eslint-disable-next-line react-hooks/set-state-in-effect
export function AddToQuoteButton({ product, compact = false }: { product: Product; compact?: boolean }) { const [inCart, setInCart] = useState(false); useEffect(() => setInCart(loadQuoteCart().some((item) => item.id === product.id)), [product.id]); function add() { addToQuoteCart(product); setInCart(true); } return <button type="button" onClick={add} disabled={inCart} className={compact ? "flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#9a702d] hover:text-[#071b33] disabled:text-emerald-700" : "flex items-center gap-2 rounded bg-[#c9a45c] px-6 py-3 text-sm font-bold text-[#071b33] hover:bg-[#e0bf79] disabled:bg-emerald-100 disabled:text-emerald-800"}>{inCart ? <CheckIcon className="size-4" /> : <ShoppingCartIcon className="size-4" />}{inCart ? "Na cotação" : "Adicionar à cotação"}</button>; }
