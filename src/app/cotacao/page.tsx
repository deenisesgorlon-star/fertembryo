import type { Metadata } from "next";
import { QuotePageClient } from "@/components/catalog/QuotePageClient";
export const metadata: Metadata = { title: "Solicitar cotação", description: "Selecione produtos FertEmbryo e envie uma solicitação de cotação." };
export default function QuotePage() { return <QuotePageClient />; }
