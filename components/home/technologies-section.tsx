import { Container, Heading, Section } from "@/components/ui";
import { homeTechnologies } from "@/data/home";
import { SectionHeading } from "./section-heading";

export function TechnologiesSection() {
  return (
    <Section tone="dark">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
          <SectionHeading
            description="Only technologies already used in this project foundation are listed here. Additional capabilities should be added after confirmation."
            eyebrow="Technologies"
            inverse
            title="A modern, typed web foundation"
          />
          <div className="grid gap-3 sm:grid-cols-2">
            {homeTechnologies.map((technology) => (
              <article className="rounded-card border border-ink-800 bg-ink-900 p-6" key={technology.name}>
                <Heading level={3} size="sm">
                  {technology.name}
                </Heading>
                <p className="mt-3 text-sm leading-6 text-ink-300">
                  {technology.purpose}
                </p>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
