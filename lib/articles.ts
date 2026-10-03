import { articles } from "@/data/articles";
import type { Article, PublishedArticle } from "@/types/article";

function isPublishedArticle(article: Article): article is PublishedArticle {
  return (
    article.status === "published" &&
    Boolean(article.publishedAt) &&
    Boolean(article.author.name.trim()) &&
    Boolean(article.review?.reviewedBy.trim()) &&
    Boolean(article.review?.reviewedAt)
  );
}

/**
 * CMS boundary for blog content. Replace only this module when adding a CMS or
 * database; route and presentation components consume the same typed contract.
 */
export async function getPublishedArticles(): Promise<readonly PublishedArticle[]> {
  return articles
    .filter(isPublishedArticle)
    .sort(
      (left, right) =>
        new Date(right.publishedAt).getTime() - new Date(left.publishedAt).getTime(),
    );
}

export async function getPublishedArticleBySlug(
  slug: string,
): Promise<PublishedArticle | undefined> {
  const article = articles.find((item) => item.slug === slug);
  return article && isPublishedArticle(article) ? article : undefined;
}

export async function getRelatedArticles(
  article: PublishedArticle,
): Promise<readonly PublishedArticle[]> {
  const published = await getPublishedArticles();
  const requested = new Set(article.relatedArticleSlugs);
  return published.filter(
    (candidate) => candidate.slug !== article.slug && requested.has(candidate.slug),
  );
}
