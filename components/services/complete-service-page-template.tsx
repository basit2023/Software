import Link from "next/link";
import { Badge, Button, CTA, Container, Heading, Section } from "@/components/ui";
import { developmentProcess } from "@/data/home";
import type { CompleteServicePageData, ServiceContentItem } from "@/types/service";
import { ServiceStructuredData } from "./service-structured-data";

type CompleteServicePageTemplateProps = Readonly<{
  page: CompleteServicePageData;
}>;

type ContentGridProps = Readonly<{
  items: readonly ServiceContentItem[];
  columns?: 2 | 3;
}>;

function ContentGrid({ items, columns = 2 }: ContentGridProps) {
  return (
    <div className={`mt-10 grid gap-4 ${columns === 3 ? "md:grid-cols-2 lg:grid-cols-3" : "md:grid-cols-2"}`}>
      {items.map((item, index) => (
        <article className="rounded-card border border-ink-200 bg-white p-6 sm:p-7" key={item.title}>
          <span className="text-xs font-bold text-brand-700">
            {String(index + 1).padStart(2, "0")}
          </span>
          <Heading className="mt-5" level={3} size="sm">{item.title}</Heading>
          <p className="mt-3 text-sm leading-6 text-ink-600">{item.description}</p>
        </article>
      ))}
    </div>
  );
}

export function CompleteServicePageTemplate({ page }: CompleteServicePageTemplateProps) {
  return (
    <>
      <ServiceStructuredData service={page.service} />
      <main id="main-content">
        <section className="bg-ink-950 py-16 text-white sm:py-20 lg:py-24">
          <Container>
            <nav aria-label="Breadcrumb" className="text-sm text-ink-400">
              <ol className="flex flex-wrap items-center gap-2" role="list">
                <li><Link className="hover:text-white" href="/">Home</Link></li>
                <li aria-hidden="true">/</li>
                <li><Link className="hover:text-white" href="/services">Services</Link></li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-ink-200">{page.service.name}</li>
              </ol>
            </nav>
            <div className="mt-12 max-w-5xl">
              <Badge variant="outline">{page.service.eyebrow}</Badge>
              <Heading className="mt-6" level={1} size="xl">{page.h1}</Heading>
              <p className="mt-6 max-w-3xl text-lg leading-8 text-ink-300 sm:text-xl">
                {page.service.summary}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button conversionEvent="start_project_click" href="/quote" size="lg">Start Your Web Project</Button>
                <Button href="/portfolio" size="lg" variant="inverseOutline">View Relevant Work</Button>
              </div>
            </div>
          </Container>
        </section>

        <Section>
          <Container size="narrow">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-700">Introduction</p>
            <Heading className="mt-4" level={2} size="lg">A website should support a real business and a real user journey</Heading>
            <div className="mt-6 space-y-5 text-base leading-8 text-ink-600 sm:text-lg">
              {page.introduction.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
            <p className="mt-6 text-sm leading-6 text-ink-600">
              For work centered on internal operations rather than a public web experience, explore
              {" "}<Link className="font-semibold text-brand-700 hover:text-brand-800" href="/services/custom-software-development">custom software development</Link>.
            </p>
          </Container>
        </Section>

        <Section tone="muted">
          <Container>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-700">Problems we solve</p>
            <Heading className="mt-4 max-w-3xl" level={2} size="lg">Common issues that hold web products back</Heading>
            <ContentGrid items={page.problems} />
          </Container>
        </Section>

        <Section>
          <Container>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-700">What we build</p>
            <Heading className="mt-4 max-w-3xl" level={2} size="lg">Web experiences matched to the product and its users</Heading>
            <ContentGrid columns={3} items={page.builds} />
          </Container>
        </Section>

        <Section tone="muted">
          <Container>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-700">Services included</p>
            <Heading className="mt-4 max-w-3xl" level={2} size="lg">A complete path from requirements to production</Heading>
            <ContentGrid columns={3} items={page.included} />
          </Container>
        </Section>

        <Section>
          <Container>
            <div className="grid gap-10 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-16">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-700">Technologies</p>
                <Heading className="mt-4" level={2} size="lg">Tools selected around the product</Heading>
                <p className="mt-5 leading-7 text-ink-600">
                  Technology is a delivery decision, not the product goal. The final stack should reflect rendering needs, integrations, editorial control, team ownership, security, and expected maintenance.
                </p>
                <Link className="mt-6 inline-flex text-sm font-semibold text-brand-700 hover:text-brand-800" href="/technologies">
                  Explore the technology approach →
                </Link>
              </div>
              <ContentGrid items={page.technologies} />
            </div>
          </Container>
        </Section>

        <Section tone="dark">
          <Container>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-300">Development process</p>
            <Heading className="mt-4 max-w-3xl" level={2} size="lg">Reviewable stages, clear decisions</Heading>
            <ol className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4" role="list">
              {developmentProcess.map((step, index) => (
                <li className="rounded-card border border-ink-800 bg-ink-900 p-5" key={step.title}>
                  <span className="text-xs font-bold text-brand-300">{String(index + 1).padStart(2, "0")}</span>
                  <Heading className="mt-4" level={3} size="sm">{step.title}</Heading>
                  <p className="mt-2 text-sm leading-6 text-ink-300">{step.description}</p>
                </li>
              ))}
            </ol>
            <Link className="mt-8 inline-flex text-sm font-semibold text-brand-300 hover:text-white" href="/process">
              See the complete delivery process →
            </Link>
          </Container>
        </Section>

        <Section>
          <Container>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-700">Why businesses need this service</p>
            <Heading className="mt-4 max-w-3xl" level={2} size="lg">A dependable website supports more than presentation</Heading>
            <ContentGrid items={page.businessReasons} />
          </Container>
        </Section>

        <Section tone="muted">
          <Container>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-700">Relevant portfolio</p>
            <Heading className="mt-4 max-w-3xl" level={2} size="lg">Web work with verified context</Heading>
            {page.portfolio.length > 0 ? (
              <div className="mt-10 grid gap-5 lg:grid-cols-3">
                {page.portfolio.map((project) => (
                  <article className="rounded-card border border-ink-200 bg-white p-6" key={project.href}>
                    <Heading level={3} size="sm">{project.title}</Heading>
                    <p className="mt-3 text-sm leading-6 text-ink-600">{project.summary}</p>
                    <Link className="mt-5 inline-flex text-sm font-semibold text-brand-700" href={project.href}>Read case study →</Link>
                  </article>
                ))}
              </div>
            ) : (
              <div className="mt-8 rounded-card border border-dashed border-ink-300 bg-white p-7 sm:p-9">
                <Badge variant="neutral">Portfolio placeholder</Badge>
                <Heading className="mt-4" level={3} size="sm">Verified web-development projects have not been supplied</Heading>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-ink-600">
                  Client names, screenshots, technologies, and results will appear only after the project information and permission to publish are confirmed.
                </p>
                <Link className="mt-5 inline-flex text-sm font-semibold text-brand-700 hover:text-brand-800" href="/portfolio">Visit the portfolio overview →</Link>
              </div>
            )}
          </Container>
        </Section>

        <Section>
          <Container>
            <div className="grid gap-10 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-20">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-700">FAQ</p>
                <Heading className="mt-4" level={2} size="lg">Questions before hiring a web-development company</Heading>
              </div>
              <div className="divide-y divide-ink-200 border-y border-ink-200">
                {page.faqs.map((faq) => (
                  <details className="group py-1" key={faq.question}>
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-5 [&::-webkit-details-marker]:hidden">
                      <Heading level={3} size="sm">{faq.question}</Heading>
                      <span aria-hidden="true" className="text-xl text-ink-500 group-open:rotate-45">+</span>
                    </summary>
                    <p className="pb-6 pr-10 text-sm leading-7 text-ink-600">{faq.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </Container>
        </Section>

        <CTA
          actions={
            <>
              <Button conversionEvent="start_project_click" href="/quote" size="lg">Start Your Web Project</Button>
              <Button href="/contact" size="lg" variant="inverseOutline">Talk About Your Requirements</Button>
            </>
          }
          description="Share the business goal, users, essential pages or workflows, integrations, and constraints. The next step is to turn them into a clear scope."
          eyebrow="Start with the problem"
          title="Plan a web product built for real use"
        />
      </main>
    </>
  );
}
