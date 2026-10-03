import Link from "next/link";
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
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-700">The problem</p>
              <Heading className="mt-4" level={2} size="md">{service.problem.title}</Heading>
              <p className="mt-4 leading-7 text-ink-600">{service.problem.description}</p>
            </article>
            <article className="rounded-card border border-brand-200 bg-brand-50 p-6 sm:p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-700">The solution</p>
              <Heading className="mt-4" level={2} size="md">{service.solution.title}</Heading>
              <p className="mt-4 leading-7 text-ink-700">{service.solution.description}</p>
            </article>
          </div>
        </Container>
      </Section>

      <ServiceListSection
        description={`The ${service.name.toLowerCase()} engagement is structured around the work needed to define and deliver the solution responsibly.`}
        eyebrow="Services included"
        items={service.included}
        title="What the engagement can include"
        tone="muted"
      />
      <ServiceListSection
        description="The final scope is defined during discovery; features are included because they support the product, not to inflate a checklist."
        eyebrow="Core capabilities"
        items={service.features}
        title="Features planned around the use case"
      />
      <ServiceListSection
        description="Specific products and providers should be selected after requirements, constraints, ownership, and maintenance expectations are understood."
        eyebrow="Technology approach"
        items={service.technologies}
        title="Technology choices follow the product"
        tone="muted"
      />

      <Section>
        <Container>
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-700">Process</p>
            <Heading className="mt-4" level={2} size="lg">A reviewable delivery path</Heading>
          </div>
          <ol className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4" role="list">
            {developmentProcess.map((step, index) => (
              <li className="rounded-card border border-ink-200 p-5" key={step.title}>
                <span className="text-xs font-bold text-brand-700">{String(index + 1).padStart(2, "0")}</span>
                <Heading className="mt-4" level={3} size="sm">{step.title}</Heading>
                <p className="mt-2 text-sm leading-6 text-ink-600">{step.description}</p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Section tone="muted">
        <Container>
          <div className="rounded-card border border-dashed border-ink-300 bg-white p-7 sm:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-700">Portfolio</p>
            <Heading className="mt-4" level={2} size="md">Verified project examples will appear here</Heading>
            <p className="mt-4 max-w-2xl leading-7 text-ink-600">
              No client names, project visuals, technologies, or results are attached to this service until disclosure and accuracy are confirmed.
            </p>
            <Link className="mt-6 inline-flex text-sm font-semibold text-brand-700 hover:text-brand-800" href="/portfolio">
              Visit the portfolio overview →
            </Link>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-20">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-700">FAQ</p>
              <Heading className="mt-4" level={2} size="lg">Questions about {service.name.toLowerCase()}</Heading>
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
        actions={<Button conversionEvent="start_project_click" href="/quote" size="lg">Start Your Project</Button>}
        description={`Share the goals and constraints behind your ${service.name.toLowerCase()} project so the next step can be defined clearly.`}
        eyebrow="Start a conversation"
        title={`Plan your ${service.name.toLowerCase()} project`}
      />
      </main>
    </>
  );
}
