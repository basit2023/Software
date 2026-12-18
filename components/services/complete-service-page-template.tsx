import Link from "next/link";
import { RelatedProjects } from "@/components/portfolio/related-projects";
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
      {items.map((item) => (
        <article className="rounded-card border border-ink-200 bg-white p-6 sm:p-7" key={item.title}>
          <Heading className="!text-lg" level={3} size="sm">{item.title}</Heading>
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
        <section className="border-b border-ink-200 bg-ink-50 py-16 sm:py-20 lg:py-24 text-ink-950">
          <Container>
            <nav aria-label="Breadcrumb" className="text-sm text-ink-500">
              <ol className="flex flex-wrap items-center gap-2" role="list">
                <li><Link className="hover:text-ink-950" href="/">Home</Link></li>
                <li aria-hidden="true">/</li>
                <li><Link className="hover:text-ink-950" href="/services">Services</Link></li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-ink-800">{page.service.name}</li>
              </ol>
            </nav>
            <div className="mt-12 max-w-5xl">
              <Badge variant="outline">{page.service.eyebrow}</Badge>
              <Heading className="mt-6" level={1} size="xl">{page.h1}</Heading>
              <p className="mt-6 max-w-3xl text-lg leading-8 text-ink-600 sm:text-xl">
                {page.service.summary}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button conversionEvent="start_project_click" href="/quote" size="lg">Get a free quote</Button>
                <Button href="/portfolio" size="lg" variant="outline">See our work</Button>
              </div>
            </div>
          </Container>
        </section>

        <Section>
          <Container size="narrow">
            <p className="text-sm font-medium text-brand-700">Introduction</p>
            <Heading className="mt-4" level={2} size="lg">More than a pretty website</Heading>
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
            <p className="text-sm font-medium text-brand-700">Problems we solve</p>
            <Heading className="mt-4 max-w-3xl" level={2} size="lg">What usually goes wrong</Heading>
            <ContentGrid items={page.problems} />
          </Container>
        </Section>

        <Section>
          <Container>
            <p className="text-sm font-medium text-brand-700">What we build</p>
            <Heading className="mt-4 max-w-3xl" level={2} size="lg">Websites and web apps we build</Heading>
            <ContentGrid columns={3} items={page.builds} />
          </Container>
        </Section>

        <Section tone="muted">
          <Container>
            <p className="text-sm font-medium text-brand-700">What&rsquo;s included</p>
            <Heading className="mt-4 max-w-3xl" level={2} size="lg">Everything from planning to launch</Heading>
            <ContentGrid columns={3} items={page.included} />
          </Container>
        </Section>

        <Section>
          <Container>
            <div className="grid gap-10 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-16">
              <div>
                <p className="text-sm font-medium text-brand-700">Technologies</p>
                <Heading className="mt-4" level={2} size="lg">Technologies we use</Heading>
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

        <Section className="border-t border-ink-200">
          <Container>
            <p className="text-sm font-medium text-brand-700">How it works</p>
            <Heading className="mt-4 max-w-3xl" level={2} size="lg">Our process</Heading>
            <ol className="mt-10 grid gap-x-8 border-t border-ink-200 sm:grid-cols-2 lg:grid-cols-4" role="list">
              {developmentProcess.map((step, index) => (
                <li className="border-b border-ink-200 py-5" key={step.title}>
                  <span className="font-mono text-sm text-ink-400">{String(index + 1).padStart(2, "0")}</span>
                  <h3 className="mt-2 font-display text-lg font-semibold text-ink-950">{step.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-ink-600">{step.description}</p>
                </li>
              ))}
            </ol>
            <Link className="mt-8 inline-flex text-sm font-semibold text-ink-900 underline decoration-ink-300 underline-offset-4 hover:decoration-brand-500" href="/process">
              More about our process
            </Link>
          </Container>
        </Section>

        <Section>
          <Container>
            <p className="text-sm font-medium text-brand-700">Why it matters</p>
            <Heading className="mt-4 max-w-3xl" level={2} size="lg">What a good website does for your business</Heading>
            <ContentGrid items={page.businessReasons} />
          </Container>
        </Section>

        <RelatedProjects serviceSlug={page.service.slug} />

        <Section>
          <Container>
            <div className="grid gap-10 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-20">
              <div>
                <p className="text-sm font-medium text-brand-700">FAQ</p>
                <Heading className="mt-4" level={2} size="lg">Common questions</Heading>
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
              <Button conversionEvent="start_project_click" href="/quote" size="lg">Get a free quote</Button>
              <Button href="/contact" size="lg" variant="inverseOutline">Contact us</Button>
            </>
          }
          description="Tell us what you need and we will reply with ideas, a timeline and a free estimate."
          eyebrow="Ready when you are"
          title="Let&rsquo;s build your website"
        />
      </main>
    </>
  );
}
