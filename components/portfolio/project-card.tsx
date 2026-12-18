import Link from "next/link";
import { Badge, Heading, ImageWrapper } from "@/components/ui";
import type { Project } from "@/types/project";

type ProjectCardProps = Readonly<{
  project: Project;
  headingLevel?: 2 | 3;
}>;

export function ProjectCard({
  project,
  headingLevel = 2,
}: ProjectCardProps) {
  return (
    <article className="group overflow-hidden rounded-card border border-ink-200 bg-white shadow-card">
      <Link aria-label={`View case study: ${project.title}`} href={`/portfolio/${project.slug}`}>
        <ImageWrapper
          alt={project.heroImage.alt}
          aspectRatio="video"
          imageClassName="object-left-top transition-transform duration-300 group-hover:scale-[1.02]"
          sizes="(min-width: 1280px) 592px, (min-width: 1024px) 50vw, 100vw"
          src={project.heroImage.src}
        />
      </Link>
      <div className="p-6 sm:p-7">
        <div className="flex flex-wrap gap-2">
          <Badge variant="neutral">{project.industry}</Badge>
          {project.projectType === "Client project" && !project.clientPublishable ? (
            <Badge variant="outline">Client under NDA</Badge>
          ) : (
            <Badge variant="outline">{project.projectType}</Badge>
          )}
        </div>
        <Heading className="mt-5" level={headingLevel} size="md">
          <Link className="rounded-sm hover:text-brand-700" href={`/portfolio/${project.slug}`}>
            {project.title}
          </Link>
        </Heading>
        <p className="mt-3 leading-7 text-ink-600">{project.shortDescription}</p>
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Platform" role="list">
          {project.technologies.slice(0, 4).map((technology) => (
            <li className="rounded-md bg-ink-100 px-2.5 py-1 text-xs font-medium text-ink-700" key={technology}>
              {technology}
            </li>
          ))}
        </ul>
        <Link className="mt-6 inline-flex rounded-sm text-sm font-semibold text-brand-700 hover:text-brand-800" href={`/portfolio/${project.slug}`}>
          View project <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}
