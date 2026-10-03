import { Container, Heading, Section } from "@/components/ui";
import { industries } from "@/data/home";
import { SectionHeading } from "./section-heading";

export function IndustriesSection() {
  return (
    <Section id="industries" tone="muted">
      <Container>
        <SectionHeading
          description="Industry-specific pages will be published only when the company can support them with verified experience and useful, distinct content."
          eyebrow="Industries"
          title="Software shaped around the operating context"
        />
        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3" role="list">
          {industries.map((industry, index) => (
            <li key={industry.name}>
              <article className="flex min-h-24 items-center rounded-card border border-ink-200 bg-white px-6 py-5 shadow-sm">
                <span className="mr-5 text-xs font-bold text-brand-600">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <Heading level={3} size="sm">{industry.name}</Heading>
              </article>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
