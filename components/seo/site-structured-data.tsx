import { companyConfig } from "@/config/company";
import { JsonLd } from "./json-ld";

export function SiteStructuredData() {
  if (!companyConfig.siteUrl || companyConfig.name === "Your Company") return null;

  const sameAs = Object.values(companyConfig.social).filter(
    (url): url is string => Boolean(url),
  );
  const organizationId = `${companyConfig.siteUrl}/#organization`;
  const websiteId = `${companyConfig.siteUrl}/#website`;

  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Organization",
            "@id": organizationId,
            name: companyConfig.name,
            url: companyConfig.siteUrl,
            ...(companyConfig.description ? { description: companyConfig.description } : {}),
            ...(sameAs.length > 0 ? { sameAs } : {}),
          },
          {
            "@type": "WebSite",
            "@id": websiteId,
            url: `${companyConfig.siteUrl}/`,
            name: companyConfig.name,
            publisher: { "@id": organizationId },
            inLanguage: "en",
          },
          {
            "@type": "WebPage",
            "@id": `${companyConfig.siteUrl}/#webpage`,
            url: `${companyConfig.siteUrl}/`,
            name: "Software Development Company",
            description:
              "Web, mobile, custom software, SaaS, AI, ERP, CRM, design, and cloud development services built around clear product goals.",
            isPartOf: { "@id": websiteId },
            about: { "@id": organizationId },
          },
        ],
      }}
    />
  );
}
