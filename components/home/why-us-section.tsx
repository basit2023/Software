import { Container, Heading, Section } from "@/components/ui";
import { whyChooseUs } from "@/data/home";
import { SectionHeading } from "./section-heading";

export function WhyUsSection() {
  return (
    <Section tone="dark">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
          <SectionHeading
            description="Trust is built through clear decisions, responsible engineering, and claims that can be supported."
            eyebrow="Why choose us"
            inverse
            title="A disciplined approach to software delivery"
          />
          <ol className="grid gap-px overflow-hidden rounded-card border border-ink-800 bg-ink-800 sm:grid-cols-2" role="list">
            {whyChooseUs.map((item, index) => (
              <li className="bg-ink-950 p-6 sm:p-7" key={item.title}>
                <span className="text-xs font-bold text-brand-300">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <Heading className="mt-5" level={3} size="sm">
                  {item.title}
                </Heading>
                <p className="mt-3 text-sm leading-6 text-ink-300">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </Section>
  );
}
