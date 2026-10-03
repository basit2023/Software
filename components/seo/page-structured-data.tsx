import { companyConfig } from "@/config/company";
import type { BreadcrumbItem } from "./breadcrumbs";
import { JsonLd } from "./json-ld";

type PageStructuredDataProps = Readonly<{
  title: string;
  description: string;
  path: string;
  breadcrumbs: readonly BreadcrumbItem[];
}>;

function absoluteUrl(path: string): string {
  return new URL(path, `${companyConfig.siteUrl}/`).toString();
}

export function PageStructuredData({
  title,
  description,
  path,
  breadcrumbs,
}: PageStructuredDataProps) {
  if (!companyConfig.siteUrl) return null;

  const pageUrl = absoluteUrl(path);
  const breadcrumbItems = breadcrumbs.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.label,
    item: absoluteUrl(item.href ?? path),
  }));

  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebPage",
            "@id": `${pageUrl}#webpage`,
            url: pageUrl,
            name: title,
            description,
            ...(companyConfig.name !== "Your Company"
              ? { isPartOf: { "@id": `${companyConfig.siteUrl}/#website` } }
              : {}),
            breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
          },
          {
            "@type": "BreadcrumbList",
            "@id": `${pageUrl}#breadcrumb`,
            itemListElement: breadcrumbItems,
          },
        ],
      }}
    />
  );
}
