import type { Metadata } from "next";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://fertembryo.fertilizevet.com.br").replace(/\/$/, "");
export const SITE_NAME = "FertEmbryo";
export const DEFAULT_SOCIAL_IMAGE = "/brand/fertembryo-logo.png";

type SeoMetadataOptions = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: string;
  noIndex?: boolean;
};

export function createSeoMetadata({ title, description, path, keywords = [], image = DEFAULT_SOCIAL_IMAGE, noIndex = false }: SeoMetadataOptions): Metadata {
  const canonicalPath = path === "/" ? "/" : path.replace(/\/$/, "");
  return {
    title,
    description,
    keywords,
    alternates: { canonical: canonicalPath },
    robots: noIndex ? { index: false, follow: false, nocache: true } : { index: true, follow: true },
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description,
      url: canonicalPath,
      siteName: SITE_NAME,
      type: "website",
      locale: "pt_BR",
      images: [{ url: image, width: 1560, height: 780, alt: `${SITE_NAME} — Genética Bovina` }],
    },
    twitter: { card: "summary_large_image", title: `${title} | ${SITE_NAME}`, description, images: [image] },
  };
}
