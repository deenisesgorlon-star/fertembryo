import type { Metadata } from "next"; import { CatalogPage } from "@/components/catalog/CatalogPage";
import { createSeoMetadata } from "@/lib/seo";
export const dynamic = "force-dynamic";
export const metadata: Metadata = createSeoMetadata({ title: "Sêmen bovino: catálogo de touros", description: "Catálogo de sêmen bovino Nelore, Brangus e outras raças, com genética selecionada para desempenho, fertilidade e resultados no rebanho.", path: "/semen", keywords: ["sêmen bovino", "sêmen Nelore", "sêmen Brangus", "touros", "genética bovina", "FertEmbryo"] });
export default function Page() { return <CatalogPage kind="semen" title="Sêmen" intro="Touros de corte e leite selecionados por desempenho, consistência e adequação aos diferentes sistemas de produção."/> }
