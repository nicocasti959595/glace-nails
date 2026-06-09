import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.brandFull,
    short_name: site.name,
    description: "Estudio de uñas en Palermo, CABA. Reservá tu turno por WhatsApp.",
    start_url: "/",
    display: "standalone",
    background_color: "#1a0a15",
    theme_color: "#1a0a15",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
    ],
  };
}
