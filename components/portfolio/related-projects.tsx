import Link from "next/link";
import { Container, Heading, Section } from "@/components/ui";
import { projects } from "@/data/projects";
import { ProjectCard } from "./project-card";

type RelatedProjectsProps = Readonly<{
  serviceSlug: string;
  tone?: "default" | "muted";
}>;

/** Real projects linked to a service through their `relatedServices`. */
export function RelatedProjects({ serviceSlug, tone = "muted" }: RelatedProjectsProps) {
  const href = `/services/${serviceSlug}`;
  const related = projects
    .filter((project) => project.status === "published")
    .filter((project) => project.relatedServices.some((service) => service.href === href))
    .slice(0, 3);

  if (related.length === 0) return null;

  return (
    <Section tone={tone}>
      <Container>
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="text-sm font-medium text-brand-700">Our work</p>
            <Heading className="mt-3" level={2} size="lg">Projects we&rsquo;ve delivered</Heading>
          </div>
          <Link
            className="shrink-0 rounded-md text-sm font-semibold text-ink-900 underline decoration-ink-300 underline-offset-4 hover:decoration-brand-500"
            href="/portfolio"
          >
            All projects
          </Link>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {related.map((project) => (
            <ProjectCard headingLevel={3} key={project.slug} project={project} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
