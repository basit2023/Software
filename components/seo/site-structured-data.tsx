import { companyConfig } from "@/config/company";
import { JsonLd } from "./json-ld";

export function SiteStructuredData() {
  if (!companyConfig.siteUrl) return null;
  const { contact } = companyConfig;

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
            logo: `${companyConfig.siteUrl}/logo.svg`,
            slogan: companyConfig.tagline,
            description: companyConfig.description,
            knowsAbout: [
              "Custom software development",
              "Web development",
              "Mobile app development",
              "SaaS development",
              "Artificial intelligence",
              "ERP systems",
              "CRM systems",
              "UI/UX design",
              "Cloud and DevOps",
            ],
            ...(contact.email ? { email: contact.email } : {}),
            ...(contact.phoneHref ? { telephone: contact.phoneHref } : {}),
            ...(contact.location
              ? { address: { "@type": "PostalAddress", streetAddress: contact.location } }
              : {}),
            ...(contact.email || contact.phoneHref
              ? {
                  contactPoint: [
                    {
                      "@type": "ContactPoint",
                      contactType: "sales",
                      availableLanguage: ["English"],
                      ...(contact.email ? { email: contact.email } : {}),
                      ...(contact.phoneHref ? { telephone: contact.phoneHref } : {}),
                      url: `${companyConfig.siteUrl}/contact`,
                    },
                  ],
                }
              : {}),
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
            name: `${companyConfig.name} | ${companyConfig.tagline}`,
            description: companyConfig.description,
            isPartOf: { "@id": websiteId },
            about: { "@id": organizationId },
          },
        ],
      }}
    />
  );
}
