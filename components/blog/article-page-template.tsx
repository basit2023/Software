import Link from "next/link";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { Badge, Button, CTA, Container, Heading, ImageWrapper, Section } from "@/components/ui";
import { formatPublicationDate } from "@/lib/date";
import type { PublishedArticle } from "@/types/article";
import { ArticleCard } from "./article-card";
import { ArticleContent } from "./article-content";
import { ArticleStructuredData } from "./article-structured-data";

type ArticlePageTemplateProps = Readonly<{
  article: PublishedArticle;
  relatedArticles: readonly PublishedArticle[];
}>;

export function ArticlePageTemplate({ article, relatedArticles }: ArticlePageTemplateProps) {
  const tableOfContents = article.content.filter(
    (block) => block.type === "heading",
  );
  const showTableOfContents = tableOfContents.length >= 3;
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Blog", href: "/blog" },
    { label: article.title },
  ] as const;

  return (
    <>
      <ArticleStructuredData article={article} />
      <main id="main-content">
        <article>
          <header className="border-b border-ink-200 bg-ink-50 py-16 sm:py-20 lg:py-24 text-ink-950">
            <Container>
              <Breadcrumbs items={breadcrumbs} />
              <div className="mt-10 grid items-end gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(22rem,0.8fr)] lg:gap-16">
                <div>
                  <div className="flex flex-wrap gap-2">
                    {article.categories.map((category) => <Badge key={category} variant="outline">{category}</Badge>)}
                  </div>
                  <Heading className="mt-6" level={1} size="xl">{article.title}</Heading>
                  <p className="mt-6 max-w-3xl text-lg leading-8 text-ink-600 sm:text-xl">{article.excerpt}</p>
                  <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-ink-500">
                    <span>By {article.author.name}{article.author.role ? `, ${article.author.role}` : ""}</span>
                    <span>Published <time dateTime={article.publishedAt}>{formatPublicationDate(article.publishedAt)}</time></span>
                    {article.updatedAt ? <span>Updated <time dateTime={article.updatedAt}>{formatPublicationDate(article.updatedAt)}</time></span> : null}
                  </div>
                </div>
                <ImageWrapper
                  alt={article.featuredImage.alt}
                  aspectRatio="video"
                  preload
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  src={article.featuredImage.src}
                  wrapperClassName="border border-ink-200 bg-white"
                />
              </div>
            </Container>
          </header>

          <Section spacing="lg">
            <Container>
              <div className={`mx-auto grid max-w-6xl gap-12 ${showTableOfContents ? "lg:grid-cols-[15rem_minmax(0,1fr)]" : "max-w-3xl"}`}>
                {showTableOfContents ? (
                  <aside>
                    <nav aria-labelledby="table-of-contents-heading" className="lg:sticky lg:top-28">
                      <Heading id="table-of-contents-heading" level={2} size="sm">On this page</Heading>
                      <ol className="mt-5 space-y-3 text-sm text-ink-600">
                        {tableOfContents.map((item) => (
                          <li className={item.level === 3 ? "pl-4" : undefined} key={item.id}>
                            <Link className="hover:text-brand-700" href={`#${item.id}`}>{item.text}</Link>
                          </li>
                        ))}
                      </ol>
                    </nav>
                  </aside>
                ) : null}
                <div>
                  <section aria-labelledby="article-introduction">
                    <Heading id="article-introduction" level={2} size="md">Introduction</Heading>
                    <div className="mt-5 space-y-5">
                      {article.introduction.map((paragraph) => (
                        <p className="text-lg leading-8 text-ink-700" key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                  </section>
                  <div className="mt-8"><ArticleContent blocks={article.content} /></div>
                  <div className="mt-12 flex flex-wrap gap-2 border-t border-ink-200 pt-6" aria-label="Article tags">
                    {article.tags.map((tag) => <Badge key={tag} variant="neutral">{tag}</Badge>)}
                  </div>
                </div>
              </div>
            </Container>
          </Section>
        </article>

        {article.relatedServices.length > 0 ? (
          <Section spacing="md" tone="muted">
            <Container>
              <Heading level={2} size="md">Related services</Heading>
              <div className="mt-6 flex flex-wrap gap-3">
                {article.relatedServices.map((service) => (
                  <Button href={service.href} key={service.href} variant="outline">{service.name}</Button>
                ))}
              </div>
            </Container>
          </Section>
        ) : null}

        {relatedArticles.length > 0 ? (
          <Section spacing="lg">
            <Container>
              <Heading level={2} size="lg">Related articles</Heading>
              <div className="mt-10 grid gap-6 md:grid-cols-2">
                {relatedArticles.map((related) => <ArticleCard article={related} key={related.slug} />)}
              </div>
            </Container>
          </Section>
        ) : null}

        <CTA
          actions={
            <>
              <Button conversionEvent="start_project_click" href="/quote" size="lg">Start Your Project</Button>
              <Button href="/blog" size="lg" variant="inverseOutline">Explore More Articles</Button>
            </>
          }
          description="Share the business goal, intended users, and constraints behind your idea. The next step is to define the right scope."
          eyebrow="Need practical guidance?"
          title="Discuss your software project"
        />
      </main>
    </>
  );
}
