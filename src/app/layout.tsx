import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://fertembryo.fertilizevet.com.br"),
  title: { default: "FertEmbryo | Genética que transforma resultados", template: "%s | FertEmbryo" },
  description: "Catálogo premium de sêmen, embriões e animais de genética bovina selecionada.",
  verification: { google: "_DHP1LEj5N4E4wX4sSDJIkzvHyupt8mgAXk3d9irPuI" },
  alternates: { canonical: "/" },
  openGraph: {
    title: "FertEmbryo | Genética bovina de alta performance",
    description: "Sêmen, embriões e animais selecionados para transformar o seu rebanho.",
    url: "/",
    siteName: "FertEmbryo",
    type: "website",
    locale: "pt_BR",
    images: [{
      url: "/brand/fertembryo-logo.png",
      width: 1560,
      height: 780,
      alt: "FertEmbryo — Genética Bovina",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "FertEmbryo | Genética bovina de alta performance",
    description: "Sêmen, embriões e animais selecionados para transformar o seu rebanho.",
    images: ["/brand/fertembryo-logo.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body><Header />{children}<Footer /></body></html>;
}
