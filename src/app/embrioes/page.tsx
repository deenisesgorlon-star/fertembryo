import type { Metadata } from "next"; import { CatalogPage } from "@/components/catalog/CatalogPage";
import { createSeoMetadata } from "@/lib/seo";
export const dynamic = "force-dynamic";
export const metadata: Metadata = createSeoMetadata({ title: "Embriões bovinos de genética superior", description: "Embriões bovinos de matrizes selecionadas e acasalamentos estratégicos para acelerar o melhoramento genético do seu rebanho.", path: "/embrioes", keywords: ["embriões bovinos", "embrião Nelore", "genética bovina", "matrizes bovinas", "FertEmbryo"] });
export default function Page() { return <CatalogPage kind="embriao" title="Embriões" intro="Matrizes superiores e acasalamentos estratégicos para acelerar o progresso genético do seu rebanho."/> }
