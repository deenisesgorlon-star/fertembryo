import type { Metadata } from "next"; import { CatalogPage } from "@/components/catalog/CatalogPage";
export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Catálogo de Embriões" };
export default function Page() { return <CatalogPage kind="embriao" title="Embriões" intro="Matrizes superiores e acasalamentos estratégicos para acelerar o progresso genético do seu rebanho."/> }
