import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { createSeoMetadata, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...createSeoMetadata({
    title: "Genética bovina de alta performance",
    description: "Sêmen bovino, embriões bovinos e animais Nelore e Brangus selecionados para acelerar os resultados do seu rebanho.",
    path: "/",
    keywords: ["FertEmbryo", "genética bovina", "sêmen bovino", "embriões bovinos", "Nelore", "Brangus"],
  }),
  title: { default: "FertEmbryo | Genética que transforma resultados", template: "%s | FertEmbryo" },
  verification: { google: "_DHP1LEj5N4E4wX4sSDJIkzvHyupt8mgAXk3d9irPuI" },
  applicationName: "FertEmbryo",
  category: "Genética bovina",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml", sizes: "any" }, { url: "/icon-512.png", type: "image/png", sizes: "512x512" }],
    shortcut: "/favicon.svg",
    apple: [{ url: "/apple-touch-icon.png", type: "image/png", sizes: "180x180" }],
  },
};

const structuredData = [
  {
    "@context": "https://schema.org", "@type": "Organization", "@id": `${SITE_URL}/#organization`,
    name: "FertEmbryo", alternateName: "FertEmbryo Genética Bovina", url: SITE_URL,
    logo: `${SITE_URL}/brand/fertembryo-logo.png`,
    description: "Empresa especializada em sêmen bovino, embriões bovinos, animais e programas de genética bovina.",
    knowsAbout: ["Genética bovina", "Sêmen bovino", "Embriões bovinos", "Nelore", "Brangus"],
  },
  {
    "@context": "https://schema.org", "@type": "WebSite", "@id": `${SITE_URL}/#website`,
    url: SITE_URL, name: "FertEmbryo", inLanguage: "pt-BR", publisher: { "@id": `${SITE_URL}/#organization` },
  },
];

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} /><Header />{children}<Footer /></body></html>;
}