import type { Metadata } from "next";
import { ArticleCard } from "@/components/blog/article-card";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { PageStructuredData } from "@/components/seo/page-structured-data";
import { Container, Heading, Section } from "@/components/ui";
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
      <header className="border-b border-ink-200 bg-ink-50 py-16 sm:py-20 lg:py-24 text-ink-950">
        <Container>
          <Breadcrumbs items={breadcrumbs} />
          <div className="mt-8 max-w-4xl">
            <p className="text-sm font-medium text-brand-600">Blog</p>
            <Heading className="mt-5" level={1} size="xl">Practical advice for building software</Heading>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-ink-600 sm:text-xl">
              Straight answers to the questions business owners ask us most: costs, timelines, choosing the right technology and the right partner.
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
              <Heading level={2} size="md">New articles coming soon</Heading>
              <p className="mt-4 max-w-2xl leading-7 text-ink-600">
                In the meantime, ask us anything using the chat button.
              </p>
            </div>
          )}
        </Container>
      </Section>

    </main>
  );
}
