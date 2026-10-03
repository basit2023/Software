import type { MetadataRoute } from "next";
import { companyConfig, isSiteLaunchReady } from "@/config/company";
import { teamMembers } from "@/data/company-content";
import { services } from "@/data/services";
import { getPublishedProjects } from "@/lib/projects";
import { getPublishedArticles } from "@/lib/articles";

const publicStaticPaths = [
  "/",
  "/about",
  "/services",
  "/portfolio",
  "/process",
  "/technologies",
  "/careers",
  "/contact",
  "/quote",
] as const;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (!isSiteLaunchReady || !companyConfig.siteUrl) return [];

  const projects = await getPublishedProjects();
  const articles = await getPublishedArticles();
  const paths = [
    ...publicStaticPaths,
    ...(teamMembers.length > 0 ? ["/team"] : []),
    ...(articles.length > 0 ? ["/blog"] : []),
    ...services.map((service) => `/services/${service.slug}`),
    ...projects.map((project) => `/portfolio/${project.slug}`),
    ...articles.map((article) => `/blog/${article.slug}`),
  ];

  return paths.map((path) => ({
    url: new URL(path, `${companyConfig.siteUrl}/`).toString(),
  }));
}
