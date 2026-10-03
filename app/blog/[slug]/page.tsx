import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticlePageTemplate } from "@/components/blog/article-page-template";
import { companyConfig } from "@/config/company";
import {
  getPublishedArticleBySlug,
  getPublishedArticles,
  getRelatedArticles,
} from "@/lib/articles";
import { createPageMetadata } from "@/lib/page-metadata";

type ArticlePageProps = Readonly<{
  params: Promise<{ slug: string }>;
}>;

export const dynamicParams = false;

export async function generateStaticParams() {
  const articles = await getPublishedArticles();
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getPublishedArticleBySlug(slug);
  if (!article) return { robots: { index: false, follow: false } };

  const path = `/blog/${article.slug}`;
  const baseMetadata = createPageMetadata({
    title: article.seo.title,
    description: article.seo.description,
    path,
  });
  const image = companyConfig.siteUrl
    ? new URL(article.featuredImage.src, `${companyConfig.siteUrl}/`).toString()
    : null;

  return {
    ...baseMetadata,
    authors: [{ name: article.author.name, url: article.author.profileHref }],
    category: article.categories[0],
    keywords: [...article.tags],
    openGraph: {
      ...baseMetadata.openGraph,
      type: "article",
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt ?? article.publishedAt,
      authors: [article.author.name],
      tags: [...article.categories, ...article.tags],
      ...(image
        ? {
            images: [
              {
                url: image,
                width: article.featuredImage.width,
                height: article.featuredImage.height,
                alt: article.featuredImage.alt,
              },
            ],
          }
        : {}),
    },
    twitter: {
      ...baseMetadata.twitter,
      card: image ? "summary_large_image" : "summary",
      ...(image ? { images: [image] } : {}),
    },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = await getPublishedArticleBySlug(slug);
  if (!article) notFound();

  const relatedArticles = await getRelatedArticles(article);
  return <ArticlePageTemplate article={article} relatedArticles={relatedArticles} />;
}
