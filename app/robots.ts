import type { MetadataRoute } from "next";
import { companyConfig } from "@/config/company";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/admin/", "/private/"],
    },
    ...(companyConfig.siteUrl
      ? { sitemap: `${companyConfig.siteUrl}/sitemap.xml`, host: companyConfig.siteUrl }
      : {}),
  };
}
