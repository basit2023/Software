import type { Metadata } from "next";
import { Container, Heading, Section } from "@/components/ui";
import { ProjectCard } from "@/components/portfolio/project-card";
import { getPublishedProjects } from "@/lib/projects";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { PageStructuredData } from "@/components/seo/page-structured-data";
import { createPageMetadata } from "@/lib/page-metadata";

const title = "Software Project Portfolio";
const description =
  "Explore software project case studies with documented requirements, solutions, features, technology choices, challenges, and verified results when available.";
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
      <section className="bg-ink-950 py-16 text-white sm:py-20 lg:py-24">
        <Container>
          <Breadcrumbs inverse items={breadcrumbs} />
          <div className="mt-8 max-w-4xl">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-300">Portfolio</p>
            <Heading className="mt-5" level={1} size="xl">Software projects documented with real context</Heading>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-ink-300 sm:text-xl">
              Each case study explains the problem, requirements, solution, technology, and delivery process. Client identities and results appear only when they are publishable and verified.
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
              <Heading level={2} size="md">No verified projects are published yet</Heading>
              <p className="mt-3 text-ink-600">Projects will appear after their content and publication permissions are confirmed.</p>
            </div>
          )}
        </Container>
      </Section>
    </main>
  );
}
