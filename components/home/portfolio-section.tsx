import Link from "next/link";
import { Container, Heading, Section } from "@/components/ui";
import { ProjectCard } from "@/components/portfolio/project-card";
import { getPublishedProjects } from "@/lib/projects";
import { SectionHeading } from "./section-heading";

export async function PortfolioSection() {
  const projects = await getPublishedProjects();
  const featuredProjects = projects.slice(0, 3);

  return (
    <Section id="portfolio" spacing="lg">
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            description="Projects are documented with their requirements, delivery decisions, and verified evidence. Client identities and results remain optional."
            eyebrow="Featured portfolio"
            title="Work presented with context, not unsupported claims"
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
            <Heading level={3} size="sm">No verified projects are published yet</Heading>
            <p className="mt-3 text-sm text-ink-600">Projects will appear after their content and publication permissions are confirmed.</p>
          </div>
        )}
      </Container>
    </Section>
  );
}
