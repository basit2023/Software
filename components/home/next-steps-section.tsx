import { Container, Heading, Section } from "@/components/ui";
import { nextSteps } from "@/data/home";
import { SectionHeading } from "./section-heading";

type NextStepsSectionProps = Readonly<{
  tone?: "default" | "muted";
}>;

export function NextStepsSection({ tone = "default" }: NextStepsSectionProps) {
  return (
    <Section id="next-steps" tone={tone}>
      <Container>
        <SectionHeading
          align="center"
          description="No long forms or pressure. Here is exactly what happens after you get in touch."
          eyebrow="What happens next"
          title="From first message to proposal in days"
        />
        <ol className="mt-12 grid gap-6 md:grid-cols-3" role="list">
          {nextSteps.map((step, index) => (
            <li className="relative rounded-card border border-ink-200 bg-white p-7 shadow-card" key={step.title}>
              <span className="grid size-10 place-items-center rounded-full bg-brand-600 text-sm font-bold text-white">
                {index + 1}
              </span>
              <Heading className="mt-5" level={3} size="sm">{step.title}</Heading>
              <p className="mt-3 text-sm leading-6 text-ink-600">{step.description}</p>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
