import Link from "next/link";
import { Badge, Button, CTA, Container, Heading, ImageWrapper, Section } from "@/components/ui";
import type { Project, ProjectContentItem } from "@/types/project";
import { ProjectStructuredData } from "./project-structured-data";

type ProjectPageTemplateProps = Readonly<{
  project: Project;
}>;

type ItemGridProps = Readonly<{
  items: readonly ProjectContentItem[];
  columns?: 2 | 3;
}>;

function ItemGrid({ items, columns = 2 }: ItemGridProps) {
  return (
    <div className={`mt-10 grid gap-4 ${columns === 3 ? "md:grid-cols-2 lg:grid-cols-3" : "md:grid-cols-2"}`}>
      {items.map((item, index) => (
        <article className="rounded-card border border-ink-200 bg-white p-6" key={item.title}>
          <span className="text-xs font-bold text-brand-700">{String(index + 1).padStart(2, "0")}</span>
          <Heading className="mt-4" level={3} size="sm">{item.title}</Heading>
          <p className="mt-3 text-sm leading-6 text-ink-600">{item.description}</p>
        </article>
      ))}
    </div>
  );
}

export function ProjectPageTemplate({ project }: ProjectPageTemplateProps) {
  const showClient = project.clientPublishable && project.clientName;

  return (
    <>
      <ProjectStructuredData project={project} />
      <main id="main-content">
        <section className="bg-ink-950 py-16 text-white sm:py-20">
          <Container>
            <nav aria-label="Breadcrumb" className="text-sm text-ink-400">
              <ol className="flex flex-wrap items-center gap-2" role="list">
                <li><Link className="hover:text-white" href="/">Home</Link></li>
                <li aria-hidden="true">/</li>
                <li><Link className="hover:text-white" href="/portfolio">Portfolio</Link></li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-ink-200">{project.title}</li>
              </ol>
            </nav>
            <div className="mt-12 grid items-end gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
              <div>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline">{project.industry}</Badge>
                  <Badge variant="outline">{project.projectType}</Badge>
                </div>
                <Heading className="mt-6" level={1} size="xl">{project.title}</Heading>
                <p className="mt-6 text-lg leading-8 text-ink-300">{project.shortDescription}</p>
                {showClient ? (
                  <p className="mt-5 text-sm text-ink-400">Client: {project.clientName}</p>
                ) : null}
              </div>
              <ImageWrapper
                alt={project.heroImage.alt}
                aspectRatio="video"
                preload
                sizes="(min-width: 1024px) 55vw, 100vw"
                src={project.heroImage.src}
                wrapperClassName="border border-ink-700 bg-ink-900"
              />
            </div>
          </Container>
        </section>

        <Section>
          <Container size="narrow">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-700">Project overview</p>
            <Heading className="mt-4" level={2} size="lg">A scalable foundation for service discovery and trust</Heading>
            <div className="mt-6 space-y-5 text-base leading-8 text-ink-600 sm:text-lg">
              {project.overview.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </Container>
        </Section>

        <Section tone="muted">
          <Container>
            <div className="grid gap-6 lg:grid-cols-2">
              <article className="rounded-card border border-ink-200 bg-white p-7 sm:p-8">
                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-700">Problem</p>
                <Heading className="mt-4" level={2} size="md">What the project needed to address</Heading>
                <p className="mt-4 leading-7 text-ink-600">{project.problem}</p>
              </article>
              <article className="rounded-card border border-brand-200 bg-brand-50 p-7 sm:p-8">
                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-700">Solution</p>
                <Heading className="mt-4" level={2} size="md">How the foundation was structured</Heading>
                <p className="mt-4 leading-7 text-ink-700">{project.solution}</p>
              </article>
            </div>
          </Container>
        </Section>

        <Section>
          <Container>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-700">Requirements</p>
            <Heading className="mt-4 max-w-3xl" level={2} size="lg">The constraints that shaped the build</Heading>
            <ol className="mt-10 grid gap-4 md:grid-cols-2" role="list">
              {project.requirements.map((requirement, index) => (
                <li className="flex gap-4 rounded-card border border-ink-200 p-5" key={requirement}>
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand-50 text-xs font-bold text-brand-700">{index + 1}</span>
                  <span className="leading-7 text-ink-700">{requirement}</span>
                </li>
              ))}
            </ol>
          </Container>
        </Section>

        <Section tone="muted">
          <Container>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-700">Features</p>
            <Heading className="mt-4 max-w-3xl" level={2} size="lg">What the platform includes</Heading>
            <ItemGrid columns={3} items={project.features} />
          </Container>
        </Section>

        <Section>
          <Container>
            <div className="grid gap-10 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-20">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-700">Technology stack</p>
                <Heading className="mt-4" level={2} size="lg">Technology used in this project</Heading>
              </div>
              <ul className="grid gap-3 sm:grid-cols-2" role="list">
                {project.technologies.map((technology) => (
                  <li className="rounded-card border border-ink-200 px-5 py-4 font-semibold text-ink-800" key={technology}>{technology}</li>
                ))}
              </ul>
            </div>
          </Container>
        </Section>

        <Section tone="dark">
          <Container>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-300">Development process</p>
            <Heading className="mt-4 max-w-3xl" level={2} size="lg">How the platform was developed</Heading>
            <div className="mt-10 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {project.process.map((step, index) => (
                <article className="rounded-card border border-ink-800 bg-ink-900 p-6" key={step.title}>
                  <span className="text-xs font-bold text-brand-300">{String(index + 1).padStart(2, "0")}</span>
                  <Heading className="mt-4" level={3} size="sm">{step.title}</Heading>
                  <p className="mt-3 text-sm leading-6 text-ink-300">{step.description}</p>
                </article>
              ))}
            </div>
          </Container>
        </Section>

        <Section>
          <Container>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-700">Screenshots</p>
            <Heading className="mt-4 max-w-3xl" level={2} size="lg">Interface and architecture views</Heading>
            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              {project.screenshots.map((screenshot) => (
                <figure key={screenshot.src}>
                  <ImageWrapper
                    alt={screenshot.alt}
                    aspectRatio="video"
                    sizes="(min-width: 1280px) 592px, (min-width: 1024px) 50vw, 100vw"
                    src={screenshot.src}
                  />
                  <figcaption className="mt-3 text-sm text-ink-600">{screenshot.alt}</figcaption>
                </figure>
              ))}
            </div>
          </Container>
        </Section>

        <Section tone="muted">
          <Container>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-700">Challenges</p>
            <Heading className="mt-4 max-w-3xl" level={2} size="lg">Constraints handled during implementation</Heading>
            <ItemGrid columns={3} items={project.challenges} />
          </Container>
        </Section>

        {project.results.length > 0 ? (
          <Section>
            <Container>
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-700">Verified results</p>
              <Heading className="mt-4" level={2} size="lg">Measured project outcomes</Heading>
              <div className="mt-10 grid gap-4 md:grid-cols-3">
                {project.results.map((result) => (
                  <article className="rounded-card border border-ink-200 p-6" key={result.label}>
                    <p className="text-3xl font-bold text-ink-950">{result.value}</p>
                    <Heading className="mt-3" level={3} size="sm">{result.label}</Heading>
                    <p className="mt-2 text-sm text-ink-600">{result.context}</p>
                  </article>
                ))}
              </div>
            </Container>
          </Section>
        ) : null}

        <Section>
          <Container>
            <div className="rounded-card border border-ink-200 p-7 sm:p-9">
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-700">Related services</p>
              <Heading className="mt-4" level={2} size="md">Capabilities connected to this project</Heading>
              <ul className="mt-6 flex flex-wrap gap-3" role="list">
                {project.relatedServices.map((service) => (
                  <li key={service.href}>
                    <Link className="inline-flex rounded-lg border border-ink-300 px-4 py-2.5 text-sm font-semibold text-ink-800 hover:border-brand-300 hover:text-brand-700" href={service.href}>{service.name}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </Container>
        </Section>

        <CTA
          actions={<Button conversionEvent="start_project_click" href="/quote" size="lg">Start Your Project</Button>}
          description="Share the problem, users, requirements, and constraints behind your project. The next step is to shape them into a clear delivery plan."
          eyebrow="Have a project in mind?"
          title="Build a maintainable digital foundation"
        />
      </main>
    </>
  );
}
