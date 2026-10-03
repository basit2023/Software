import Link from "next/link";
import { Badge, Heading, ImageWrapper } from "@/components/ui";
import { formatPublicationDate } from "@/lib/date";
import type { PublishedArticle } from "@/types/article";

type ArticleCardProps = Readonly<{
  article: PublishedArticle;
  headingLevel?: 2 | 3;
}>;

export function ArticleCard({ article, headingLevel = 2 }: ArticleCardProps) {
  return (
    <article className="group overflow-hidden rounded-card border border-ink-200 bg-white shadow-card">
      <Link aria-label={`Read article: ${article.title}`} href={`/blog/${article.slug}`}>
        <ImageWrapper
          alt={article.featuredImage.alt}
          aspectRatio="video"
          imageClassName="transition-transform duration-300 group-hover:scale-[1.02]"
          sizes="(min-width: 1280px) 592px, (min-width: 1024px) 50vw, 100vw"
          src={article.featuredImage.src}
        />
      </Link>
      <div className="p-6 sm:p-7">
        <div className="flex flex-wrap gap-2">
          {article.categories.map((category) => (
            <Badge key={category} variant="neutral">{category}</Badge>
          ))}
        </div>
        <Heading className="mt-5" level={headingLevel} size="md">
          <Link className="rounded-sm hover:text-brand-700" href={`/blog/${article.slug}`}>
            {article.title}
          </Link>
        </Heading>
        <p className="mt-3 leading-7 text-ink-600">{article.excerpt}</p>
        <div className="mt-5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink-500">
          <span>By {article.author.name}</span>
          <time dateTime={article.publishedAt}>{formatPublicationDate(article.publishedAt)}</time>
        </div>
        <Link className="mt-6 inline-flex text-sm font-semibold text-brand-700 hover:text-brand-800" href={`/blog/${article.slug}`}>
          Read {article.title} <span aria-hidden="true" className="ml-2">→</span>
        </Link>
      </div>
    </article>
  );
}
