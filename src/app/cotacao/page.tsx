import type { Metadata } from "next";
import { QuotePageClient } from "@/components/catalog/QuotePageClient";
import { createSeoMetadata } from "@/lib/seo";
export const metadata: Metadata = createSeoMetadata({ title: "Solicitar cotação", description: "Selecione produtos FertEmbryo e envie uma solicitação de cotação.", path: "/cotacao", noIndex: true });
export default function QuotePage() { return <QuotePageClient />; }
