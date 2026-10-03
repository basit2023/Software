import { companyConfig } from "@/config/company";
import type { ServicePageData } from "@/types/service";
import { JsonLd } from "@/components/seo/json-ld";

type ServiceStructuredDataProps = Readonly<{
  service: ServicePageData;
}>;

function absoluteUrl(path: string): string {
  return new URL(path, `${companyConfig.siteUrl}/`).toString();
}

export function ServiceStructuredData({ service }: ServiceStructuredDataProps) {
  if (!companyConfig.siteUrl) return null;

  const path = `/services/${service.slug}`;
  const pageUrl = absoluteUrl(path);
  const provider =
    companyConfig.name === "Your Company"
      ? {}
      : {
          provider: { "@id": `${companyConfig.siteUrl}/#organization` },
        };

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: absoluteUrl("/"),
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Services",
            item: absoluteUrl("/services"),
          },
          {
            "@type": "ListItem",
            position: 3,
            name: service.name,
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: service.name,
        description: service.seoDescription,
        ...(companyConfig.name !== "Your Company"
          ? { isPartOf: { "@id": `${companyConfig.siteUrl}/#website` } }
          : {}),
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      },
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: service.name,
        serviceType: service.name,
        description: service.seoDescription,
        url: pageUrl,
        ...provider,
      },
    ],
  };

  return (
    <JsonLd data={structuredData} />
  );
}
