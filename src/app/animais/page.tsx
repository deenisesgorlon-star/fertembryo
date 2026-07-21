import type { Metadata } from "next"; import { CatalogPage } from "@/components/catalog/CatalogPage";
import { createSeoMetadata } from "@/lib/seo";
export const dynamic = "force-dynamic";
export const metadata: Metadata = createSeoMetadata({ title: "Animais Nelore e Brangus selecionados", description: "Reprodutores e matrizes Nelore, Brangus e outras raças com avaliação genética para escolhas seguras e produtivas.", path: "/animais", keywords: ["animais Nelore", "animais Brangus", "touros Nelore", "touros Brangus", "genética bovina", "FertEmbryo"] });
export default function Page() { return <CatalogPage kind="animal" title="Animais" intro="Reprodutores avaliados, com informações claras para uma escolha segura e alinhada ao seu objetivo."/> }
