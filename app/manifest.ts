import type { MetadataRoute } from "next";
import { companyConfig } from "@/config/company";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${companyConfig.name} - ${companyConfig.tagline}`,
    short_name: companyConfig.name,
    description: companyConfig.description,
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#151311",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  };
}
