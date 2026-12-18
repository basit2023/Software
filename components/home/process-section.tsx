import Image from "next/image";
import { Container, Section } from "@/components/ui";
import { developmentProcess } from "@/data/home";
import developersAtWork from "@/public/images/photos/developers-at-work.jpg";
import { SectionHeading } from "./section-heading";

export function ProcessSection() {
  return (
    <Section className="border-t border-ink-200" id="process" spacing="lg">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              description="Small steps, weekly demos and no surprises. You see working software early and can change direction before it gets expensive."
              eyebrow="How a project runs"
              title="From first call to launch, and after"
            />
            <div className="relative mt-10 aspect-[4/3] overflow-hidden rounded-[var(--radius-photo)] bg-ink-200">
              <Image
                alt="Developers reviewing code on their monitors"
                className="object-cover"
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 40vw, 100vw"
                src={developersAtWork}
              />
            </div>
          </div>
          <ol className="border-t border-ink-200" role="list">
            {developmentProcess.map((step, index) => (
              <li className="grid grid-cols-[3rem_1fr] gap-4 border-b border-ink-200 py-6" key={step.title}>
                <span className="pt-1 font-mono text-sm text-ink-400">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-ink-950">{step.title}</h3>
                  <p className="mt-1.5 text-sm leading-6 text-ink-600">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </Section>
  );
}
