import Image from "next/image";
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
      {items.map((item) => (
        <article className="rounded-card border border-ink-200 bg-white p-6" key={item.title}>
          <Heading className="!text-lg" level={3} size="sm">{item.title}</Heading>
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
        <section className="border-b border-ink-200 bg-ink-50 py-16 sm:py-20 text-ink-950">
          <Container>
            <nav aria-label="Breadcrumb" className="text-sm text-ink-500">
              <ol className="flex flex-wrap items-center gap-2" role="list">
                <li><Link className="hover:text-ink-950" href="/">Home</Link></li>
                <li aria-hidden="true">/</li>
                <li><Link className="hover:text-ink-950" href="/portfolio">Portfolio</Link></li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-ink-800">{project.title}</li>
              </ol>
            </nav>
            <div className="mt-12 grid items-end gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
              <div>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline">{project.industry}</Badge>
                  <Badge variant="outline">{project.projectType}</Badge>
                </div>
                <Heading className="mt-6" level={1} size="xl">{project.title}</Heading>
                <p className="mt-6 text-lg leading-8 text-ink-600">{project.shortDescription}</p>
                <p className="mt-5 text-sm text-ink-500">
                  {showClient
                    ? `Client: ${project.clientName}`
                    : project.projectType === "Client project"
                      ? "Client name withheld under NDA. Happy to share more details on a call."
                      : null}
                </p>
              </div>
              <ImageWrapper
                alt={project.heroImage.alt}
                aspectRatio="video"
                imageClassName="object-left-top"
                preload
                sizes="(min-width: 1024px) 55vw, 100vw"
                src={project.heroImage.src}
                wrapperClassName="border border-ink-200 bg-white"
              />
            </div>
          </Container>
        </section>

        <Section>
          <Container size="narrow">
            <p className="text-sm font-medium text-brand-700">Overview</p>
            <Heading className="mt-4" level={2} size="lg">About the project</Heading>
            <div className="mt-6 space-y-5 text-base leading-8 text-ink-600 sm:text-lg">
              {project.overview.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </Container>
        </Section>

        <Section tone="muted">
          <Container>
            <div className="grid gap-6 lg:grid-cols-2">
              <article className="rounded-card border border-ink-200 bg-white p-7 sm:p-8">
                <p className="text-sm font-medium text-brand-700">Problem</p>
                <Heading className="mt-4" level={2} size="md">What wasn&rsquo;t working</Heading>
                <p className="mt-4 leading-7 text-ink-600">{project.problem}</p>
              </article>
              <article className="rounded-card border border-brand-200 bg-brand-50 p-7 sm:p-8">
                <p className="text-sm font-medium text-brand-700">Solution</p>
                <Heading className="mt-4" level={2} size="md">What we built</Heading>
                <p className="mt-4 leading-7 text-ink-700">{project.solution}</p>
              </article>
            </div>
          </Container>
        </Section>

        <Section>
          <Container>
            <p className="text-sm font-medium text-brand-700">Goals</p>
            <Heading className="mt-4 max-w-3xl" level={2} size="lg">What the client needed</Heading>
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
            <p className="text-sm font-medium text-brand-700">Features</p>
            <Heading className="mt-4 max-w-3xl" level={2} size="lg">Key features</Heading>
            <ItemGrid columns={3} items={project.features} />
          </Container>
        </Section>

        <Section>
          <Container>
            <div className="grid gap-10 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-20">
              <div>
                <p className="text-sm font-medium text-brand-700">Platform</p>
                <Heading className="mt-4" level={2} size="lg">What was delivered</Heading>
              </div>
              <ul className="grid gap-3 sm:grid-cols-2" role="list">
                {project.technologies.map((technology) => (
                  <li className="rounded-card border border-ink-200 px-5 py-4 font-semibold text-ink-800" key={technology}>{technology}</li>
                ))}
              </ul>
            </div>
          </Container>
        </Section>

        {project.process.length > 0 ? (
          <Section className="border-t border-ink-200">
            <Container>
              <p className="text-sm font-medium text-brand-700">How we worked</p>
              <Heading className="mt-4 max-w-3xl" level={2} size="lg">Project steps</Heading>
              <ol className="mt-10 border-t border-ink-200" role="list">
                {project.process.map((step, index) => (
                  <li className="grid grid-cols-[3rem_1fr] gap-4 border-b border-ink-200 py-5" key={step.title}>
                    <span className="pt-1 font-mono text-sm text-ink-400">{String(index + 1).padStart(2, "0")}</span>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-ink-950">{step.title}</h3>
                      <p className="mt-1 text-sm leading-6 text-ink-600">{step.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Container>
          </Section>
        ) : null}

        {project.screenshots.length > 0 ? (
        <Section>
          <Container>
            <p className="text-sm font-medium text-brand-700">Screenshots</p>
            <Heading className="mt-4 max-w-3xl" level={2} size="lg">Inside the product</Heading>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-ink-600">
              Real screens from the delivered system. Client names and personal data are hidden.
            </p>
            <div className="mt-10 grid gap-10">
              {project.screenshots.map((screenshot) => (
                <figure key={screenshot.src}>
                  <div className="overflow-hidden rounded-xl border border-ink-200 bg-white shadow-card">
                    <div aria-hidden="true" className="flex items-center gap-1.5 border-b border-ink-200 bg-ink-50 px-4 py-2.5">
                      <span className="size-2.5 rounded-full bg-ink-300" />
                      <span className="size-2.5 rounded-full bg-ink-300" />
                      <span className="size-2.5 rounded-full bg-ink-300" />
                    </div>
                    <Image
                      alt={screenshot.alt}
                      className="h-auto w-full"
                      height={screenshot.height}
                      sizes="(min-width: 1280px) 1216px, 100vw"
                      src={screenshot.src}
                      width={screenshot.width}
                    />
                  </div>
                  <figcaption className="mt-3 text-sm text-ink-600">{screenshot.alt}</figcaption>
                </figure>
              ))}
            </div>
          </Container>
        </Section>
        ) : null}

        <Section tone="muted">
          <Container>
            <p className="text-sm font-medium text-brand-700">Challenges</p>
            <Heading className="mt-4 max-w-3xl" level={2} size="lg">Problems we solved along the way</Heading>
            <ItemGrid columns={3} items={project.challenges} />
          </Container>
        </Section>

        {project.results.length > 0 ? (
          <Section>
            <Container>
              <p className="text-sm font-medium text-brand-700">Results</p>
              <Heading className="mt-4" level={2} size="lg">Outcomes</Heading>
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
              <p className="text-sm font-medium text-brand-700">Related services</p>
              <Heading className="mt-4" level={2} size="md">Services used in this project</Heading>
              <ul className="mt-6 flex flex-wrap gap-3" role="list">
                {project.relatedServices.map((service) => (
                  <li key={service.href}>
                    <Link className="inline-flex rounded-full border border-ink-300 px-4 py-2.5 text-sm font-semibold text-ink-800 hover:border-brand-300 hover:text-brand-700" href={service.href}>{service.name}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </Container>
        </Section>

        <CTA
          actions={<Button conversionEvent="start_project_click" href="/quote" size="lg">Get a free quote</Button>}
          description="We have built systems like this before. Tell us what you need and we will reply with a plan, timeline and estimate."
          eyebrow="Need something similar?"
          title="Let&rsquo;s build yours"
        />
      </main>
    </>
  );
}
