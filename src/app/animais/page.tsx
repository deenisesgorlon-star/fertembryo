import type { Metadata } from "next"; import { CatalogPage } from "@/components/catalog/CatalogPage";
export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Catálogo de Animais" };
export default function Page() { return <CatalogPage kind="animal" title="Animais" intro="Reprodutores avaliados, com informações claras para uma escolha segura e alinhada ao seu objetivo."/> }
