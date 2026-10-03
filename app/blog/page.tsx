import type { Metadata } from "next";
import { ArticleCard } from "@/components/blog/article-card";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { PageStructuredData } from "@/components/seo/page-structured-data";
import { Container, Heading, Section } from "@/components/ui";
import { editorialTopics } from "@/data/articles";
import { getPublishedArticles } from "@/lib/articles";
import { createPageMetadata } from "@/lib/page-metadata";

const title = "Software Development Insights";
const description =
  "Practical software development articles for buyers and product teams evaluating costs, architecture, technology choices, delivery, and software partners.";
const breadcrumbs = [{ label: "Home", href: "/" }, { label: "Blog" }] as const;

export async function generateMetadata(): Promise<Metadata> {
  const publishedArticles = await getPublishedArticles();
  const metadata = createPageMetadata({ title, description, path: "/blog" });

  if (publishedArticles.length > 0) return metadata;

  return {
    ...metadata,
    robots: {
      index: false,
      follow: true,
    },
  };
}

export default async function BlogPage() {
  const publishedArticles = await getPublishedArticles();

  return (
    <main id="main-content">
      {publishedArticles.length > 0 ? (
        <PageStructuredData breadcrumbs={breadcrumbs} description={description} path="/blog" title={title} />
      ) : null}
      <header className="bg-ink-950 py-16 text-white sm:py-20 lg:py-24">
        <Container>
          <Breadcrumbs inverse items={breadcrumbs} />
          <div className="mt-8 max-w-4xl">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-300">Insights</p>
            <Heading className="mt-5" level={1} size="xl">Practical guidance for software decisions</Heading>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-ink-300 sm:text-xl">
              Articles are designed around questions buyers and product teams genuinely ask. Nothing is published until its facts, examples, authorship, and links receive human review.
            </p>
          </div>
        </Container>
      </header>

      <Section spacing="lg">
        <Container>
          {publishedArticles.length > 0 ? (
            <>
              <Heading level={2} size="lg">Latest articles</Heading>
              <div className="mt-10 grid gap-7 lg:grid-cols-2">
                {publishedArticles.map((article) => (
                  <ArticleCard article={article} headingLevel={3} key={article.slug} />
                ))}
              </div>
            </>
          ) : (
            <div className="rounded-card border border-dashed border-ink-300 bg-ink-50 p-8 sm:p-10">
              <Heading level={2} size="md">No reviewed articles are published yet</Heading>
              <p className="mt-4 max-w-2xl leading-7 text-ink-600">
                Drafts and editorial ideas do not generate public article URLs. The blog index will become indexable automatically when its first reviewed article is explicitly published.
              </p>
            </div>
          )}
        </Container>
      </Section>

      <Section spacing="lg" tone="muted">
        <Container>
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-700">Editorial roadmap</p>
            <Heading className="mt-4" level={2} size="lg">Questions worth answering with useful depth</Heading>
            <p className="mt-5 text-lg leading-8 text-ink-600">
              These are planned topics, not published articles. Each should be supported by expert review, concrete decision criteria, and links to relevant services before publication.
            </p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {editorialTopics.map((topic) => (
              <article className="rounded-card border border-ink-200 bg-white p-6 shadow-card" key={topic.title}>
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-brand-700">{topic.relatedService}</p>
                <Heading className="mt-4" level={3} size="sm">{topic.title}</Heading>
                <p className="mt-3 text-sm leading-6 text-ink-600">{topic.searchIntent}</p>
                <p className="mt-5 text-xs font-semibold text-ink-500">Planned — not published</p>
              </article>
            ))}
          </div>
        </Container>
      </Section>
    </main>
  );
}
