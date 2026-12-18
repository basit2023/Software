import Link from "next/link";
import { Container, Heading, Section } from "@/components/ui";
import { ProjectCard } from "@/components/portfolio/project-card";
import { getPublishedProjects } from "@/lib/projects";
import { SectionHeading } from "./section-heading";

export async function PortfolioSection() {
  const projects = await getPublishedProjects();
  const featuredProjects = projects.slice(0, 4);

  return (
    <Section id="portfolio" spacing="lg">
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            description="A few of the systems we have designed and built. Client names are kept private under NDA."
            eyebrow="Our work"
            title="Recent projects"
          />
          <Link className="text-sm font-semibold text-brand-700 hover:text-brand-800" href="/portfolio">
            View the complete portfolio →
          </Link>
        </div>

        {featuredProjects.length > 0 ? (
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {featuredProjects.map((project) => (
              <ProjectCard
                headingLevel={3}
                key={project.slug}
                project={project}
              />
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-card border border-dashed border-ink-300 p-7">
            <Heading level={3} size="sm">Projects coming soon</Heading>
            <p className="mt-3 text-sm text-ink-600">Ask us for examples of our work on a call.</p>
          </div>
        )}
      </Container>
    </Section>
  );
}
