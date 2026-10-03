import { JsonLd } from "@/components/seo/json-ld";
import { companyConfig } from "@/config/company";
import type { PublishedArticle } from "@/types/article";

type ArticleStructuredDataProps = Readonly<{
  article: PublishedArticle;
}>;

function absoluteUrl(path: string): string {
  return new URL(path, `${companyConfig.siteUrl}/`).toString();
}

export function ArticleStructuredData({ article }: ArticleStructuredDataProps) {
  if (!companyConfig.siteUrl) return null;

  const path = `/blog/${article.slug}`;
  const pageUrl = absoluteUrl(path);
  const breadcrumbId = `${pageUrl}#breadcrumb`;
  const webPageId = `${pageUrl}#webpage`;
  const articleId = `${pageUrl}#article`;

  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "BreadcrumbList",
            "@id": breadcrumbId,
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
              { "@type": "ListItem", position: 2, name: "Blog", item: absoluteUrl("/blog") },
              { "@type": "ListItem", position: 3, name: article.title, item: pageUrl },
            ],
          },
          {
            "@type": "WebPage",
            "@id": webPageId,
            url: pageUrl,
            name: article.seo.title,
            description: article.seo.description,
            breadcrumb: { "@id": breadcrumbId },
            mainEntity: { "@id": articleId },
            ...(companyConfig.name !== "Your Company"
              ? { isPartOf: { "@id": `${companyConfig.siteUrl}/#website` } }
              : {}),
          },
          {
            "@type": "Article",
            "@id": articleId,
            headline: article.title,
            description: article.excerpt,
            image: [absoluteUrl(article.featuredImage.src)],
            datePublished: article.publishedAt,
            dateModified: article.updatedAt ?? article.publishedAt,
            author: {
              "@type": "Person",
              name: article.author.name,
              ...(article.author.profileHref
                ? { url: absoluteUrl(article.author.profileHref) }
                : {}),
            },
            ...(companyConfig.name !== "Your Company"
              ? { publisher: { "@id": `${companyConfig.siteUrl}/#organization` } }
              : {}),
            mainEntityOfPage: { "@id": webPageId },
            articleSection: article.categories,
            keywords: article.tags.join(", "),
          },
        ],
      }}
    />
  );
}
