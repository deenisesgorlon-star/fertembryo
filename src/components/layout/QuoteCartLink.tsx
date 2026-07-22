"use client";
import Link from "next/link";
import { ShoppingCartIcon } from "@heroicons/react/24/outline";
import { useEffect, useState } from "react";
import { loadQuoteCart } from "@/services/quote-cart";
export function QuoteCartLink({ onClick }: { onClick?: () => void }) { const [count, setCount] = useState(0); useEffect(() => { const update = () => setCount(loadQuoteCart().length); update(); window.addEventListener("fertembryo:quote-updated", update); window.addEventListener("storage", update); return () => { window.removeEventListener("fertembryo:quote-updated", update); window.removeEventListener("storage", update); }; }, []); return <Link href="/cotacao" onClick={onClick} className="relative flex items-center gap-1 text-sm font-bold text-[#18304c] hover:text-[#b58532]"><ShoppingCartIcon className="size-6" /><span className="hidden xl:inline">Cotação</span>{count > 0 && <span className="absolute -right-2 -top-3 grid size-5 place-items-center rounded-full bg-[#c48c35] text-[10px] text-white">{count}</span>}</Link>; }
