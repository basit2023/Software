import { companyConfig } from "@/config/company";
import type { Project } from "@/types/project";
import { JsonLd } from "@/components/seo/json-ld";

type ProjectStructuredDataProps = Readonly<{
  project: Project;
}>;

function resolveUrl(path: string): string {
  return new URL(path, `${companyConfig.siteUrl}/`).toString();
}

export function ProjectStructuredData({ project }: ProjectStructuredDataProps) {
  if (!companyConfig.siteUrl) return null;

  const projectPath = `/portfolio/${project.slug}`;
  const pageUrl = resolveUrl(projectPath);
  const creator =
    companyConfig.name === "Your Company"
      ? {}
      : {
          creator: {
            "@id": `${companyConfig.siteUrl}/#organization`,
          },
          publisher: { "@id": `${companyConfig.siteUrl}/#organization` },
        };

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: resolveUrl("/") },
          { "@type": "ListItem", position: 2, name: "Portfolio", item: resolveUrl("/portfolio") },
          { "@type": "ListItem", position: 3, name: project.title, item: resolveUrl(projectPath) },
        ],
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: project.seo.title,
        description: project.seo.description,
        ...(companyConfig.name !== "Your Company"
          ? { isPartOf: { "@id": `${companyConfig.siteUrl}/#website` } }
          : {}),
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
        mainEntity: { "@id": `${pageUrl}#article` },
      },
      {
        "@type": "Article",
        "@id": `${pageUrl}#article`,
        name: project.title,
        headline: project.title,
        description: project.seo.description,
        url: pageUrl,
        mainEntityOfPage: { "@id": `${pageUrl}#webpage` },
        image: project.screenshots.map((image) => resolveUrl(image.src)),
        articleSection: "Software project case study",
        about: project.industry,
        keywords: project.technologies.join(", "),
        ...creator,
      },
    ],
  };

  return (
    <JsonLd data={structuredData} />
  );
}
