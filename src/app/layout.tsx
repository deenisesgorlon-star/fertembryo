import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: { default: "FertEmbryo | Genética que transforma resultados", template: "%s | FertEmbryo" },
  description: "Catálogo premium de sêmen, embriões e animais de genética bovina selecionada.",
  openGraph: { title: "FertEmbryo", description: "Genética bovina de alta performance.", type: "website", locale: "pt_BR", images: [{ url: "/images/hero-home.jpg", width: 1536, height: 1024, alt: "Genética bovina FertEmbryo" }] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body><Header />{children}<Footer /></body></html>;
}
