import { Container, Heading, Section } from "@/components/ui";
import { industries } from "@/data/home";
import { SectionHeading } from "./section-heading";

export function IndustriesSection() {
  return (
    <Section id="industries" tone="muted">
      <Container>
        <SectionHeading
          description="Healthcare, fintech, real estate, logistics, education and more. We learn your business first, then build software around how your team and customers actually work."
          eyebrow="Industries"
          title="Software development for your industry"
        />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" role="list">
          {industries.map((industry) => (
            <li key={industry.name}>
              <article className="h-full rounded-card border border-ink-200 bg-white p-6">
                <Heading className="!text-lg" level={3} size="sm">{industry.name}</Heading>
                <ul className="mt-4 space-y-2 text-sm text-ink-600" role="list">
                  {industry.examples.map((example) => (
                    <li className="flex gap-2" key={example}>
                      <span aria-hidden="true" className="text-brand-600">•</span>
                      {example}
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
