import { RelatedProjects } from "@/components/portfolio/related-projects";
import { Button, CTA, Container, Heading, Section } from "@/components/ui";
import { developmentProcess } from "@/data/home";
import type { ServicePageData } from "@/types/service";
import { ServiceHero } from "./service-hero";
import { ServiceListSection } from "./service-list-section";
import { ServiceStructuredData } from "./service-structured-data";

type ServicePageTemplateProps = Readonly<{
  service: ServicePageData;
}>;

export function ServicePageTemplate({ service }: ServicePageTemplateProps) {
  return (
    <>
      <ServiceStructuredData service={service} />
      <main id="main-content">
      <ServiceHero service={service} />

      <Section>
        <Container>
          <div className="grid gap-6 lg:grid-cols-2">
            <article className="rounded-card border border-ink-200 p-6 sm:p-8">
              <p className="text-sm font-medium text-brand-700">The problem</p>
              <Heading className="mt-4" level={2} size="md">{service.problem.title}</Heading>
              <p className="mt-4 leading-7 text-ink-600">{service.problem.description}</p>
            </article>
            <article className="rounded-card border border-brand-200 bg-brand-50 p-6 sm:p-8">
              <p className="text-sm font-medium text-brand-700">The solution</p>
              <Heading className="mt-4" level={2} size="md">{service.solution.title}</Heading>
              <p className="mt-4 leading-7 text-ink-700">{service.solution.description}</p>
            </article>
          </div>
        </Container>
      </Section>

      <ServiceListSection
        description="Everything you need, handled by one team from start to finish."
        eyebrow="What&rsquo;s included"
        items={service.included}
        title="What you get"
        tone="muted"
      />
      <ServiceListSection
        description="Typical features we build. Your exact list is agreed during the free discovery call."
        eyebrow="Features"
        items={service.features}
        title="Key features"
      />
      <ServiceListSection
        description="Proven technology chosen to fit your project, budget and future plans."
        eyebrow="Technology"
        items={service.technologies}
        title="Technologies we use"
        tone="muted"
      />

      <Section>
        <Container>
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-brand-700">How it works</p>
            <Heading className="mt-4" level={2} size="lg">Our process</Heading>
          </div>
          <ol className="mt-10 grid gap-x-8 border-t border-ink-200 sm:grid-cols-2 lg:grid-cols-4" role="list">
            {developmentProcess.map((step, index) => (
              <li className="border-b border-ink-200 py-5" key={step.title}>
                <span className="font-mono text-sm text-ink-400">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 font-display text-lg font-semibold text-ink-950">{step.title}</h3>
                <p className="mt-1 text-sm leading-6 text-ink-600">{step.description}</p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <RelatedProjects serviceSlug={service.slug} />

      <Section>
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-20">
            <div>
              <p className="text-sm font-medium text-brand-700">FAQ</p>
              <Heading className="mt-4" level={2} size="lg">Common questions</Heading>
            </div>
            <div className="divide-y divide-ink-200 border-y border-ink-200">
              {service.faqs.map((faq) => (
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
        actions={<Button conversionEvent="start_project_click" href="/quote" size="lg">Get a free quote</Button>}
        description="Tell us what you need and we will reply with ideas, a timeline and a free estimate."
        eyebrow="Ready when you are"
        title={`Let's talk about your ${service.name.toLowerCase()} project`}
      />
      </main>
    </>
  );
}
