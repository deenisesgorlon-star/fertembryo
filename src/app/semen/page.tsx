import type { Metadata } from "next"; import { CatalogPage } from "@/components/catalog/CatalogPage";
export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Catálogo de Sêmen" };
export default function Page() { return <CatalogPage kind="semen" title="Sêmen" intro="Touros de corte e leite selecionados por desempenho, consistência e adequação aos diferentes sistemas de produção."/> }
