import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "FertEmbryo — Genética Bovina",
    short_name: "FertEmbryo",
    description: "Sêmen, embriões e animais de genética bovina selecionada.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#071b33",
    icons: [
      { src: "/favicon.ico", sizes: "16x16 32x32 48x48", type: "image/x-icon" },
      { src: "/icon.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png", purpose: "any" },
    ],
  };
}
