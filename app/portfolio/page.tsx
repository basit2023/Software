import type { Metadata } from "next";
import { Container, Heading, Section } from "@/components/ui";
import { ProjectCard } from "@/components/portfolio/project-card";
import { getPublishedProjects } from "@/lib/projects";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { PageStructuredData } from "@/components/seo/page-structured-data";
import { createPageMetadata } from "@/lib/page-metadata";

const title = "Our Work - CRM, HRM, Web & Mobile App Projects";
const description =
  "Projects built by Codevera: a sales CRM with lead distribution, an HRM system, a news website, a job portal, a file converter, mobile apps and WordPress websites.";
const breadcrumbs = [{ label: "Home", href: "/" }, { label: "Portfolio" }] as const;

export const metadata: Metadata = createPageMetadata({
  title,
  description,
  path: "/portfolio",
});

export default async function PortfolioPage() {
  const projects = await getPublishedProjects();

  return (
    <main id="main-content">
      <PageStructuredData breadcrumbs={breadcrumbs} description={description} path="/portfolio" title={title} />
      <section className="border-b border-ink-200 bg-ink-50 py-16 sm:py-20 lg:py-24 text-ink-950">
        <Container>
          <Breadcrumbs items={breadcrumbs} />
          <div className="mt-8 max-w-4xl">
            <p className="text-sm font-medium text-brand-600">Portfolio</p>
            <Heading className="mt-5" level={1} size="xl">Software we&rsquo;ve built for real businesses</Heading>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-ink-600 sm:text-xl">
              CRMs, HR systems, portals, websites and mobile apps. Most of our clients prefer to stay private, so names are withheld under NDA, but we are happy to walk you through the work on a call.
            </p>
          </div>
        </Container>
      </section>

      <Section spacing="lg">
        <Container>
          {projects.length > 0 ? (
            <div className="grid gap-7 lg:grid-cols-2">
              {projects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          ) : (
            <div className="rounded-card border border-dashed border-ink-300 p-8">
              <Heading level={2} size="md">Projects coming soon</Heading>
              <p className="mt-3 text-ink-600">Ask us for examples of our work on a call.</p>
            </div>
          )}
        </Container>
      </Section>
    </main>
  );
}
