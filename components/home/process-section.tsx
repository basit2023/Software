import { Container, Heading, Section } from "@/components/ui";
import { developmentProcess } from "@/data/home";
import { SectionHeading } from "./section-heading";

export function ProcessSection() {
  return (
    <Section id="process" spacing="lg">
      <Container>
        <SectionHeading
          description="A staged process keeps decisions visible and reduces avoidable rework as the product moves toward release."
          eyebrow="Development process"
          title="A clear path from discovery to support"
        />
        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-7" role="list">
          {developmentProcess.map((step, index) => (
            <li className="relative rounded-card border border-ink-200 p-5" key={step.title}>
              <div className="flex items-center justify-between">
                <span className="grid size-8 place-items-center rounded-full bg-brand-50 text-xs font-bold text-brand-700">
                  {index + 1}
                </span>
                {index < developmentProcess.length - 1 ? (
                  <span aria-hidden="true" className="hidden text-ink-300 lg:block">→</span>
                ) : null}
              </div>
              <Heading className="mt-5" level={3} size="sm">
                {step.title}
              </Heading>
              <p className="mt-2 text-sm leading-6 text-ink-600">{step.description}</p>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
