import Link from "next/link";
import { Container, Heading, Section } from "@/components/ui";
import { technologyCategories } from "@/data/company-content";
import { SectionHeading } from "./section-heading";

export function TechnologiesSection() {
  return (
    <Section className="border-t border-ink-200" id="technologies" spacing="lg">
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            description="We pick proven, well-supported technology for each project, so your product is fast, secure, and easy to hire for later."
            eyebrow="Technology stack"
            title="Modern technologies we build with"
          />
          <Link className="shrink-0 rounded-md text-sm font-semibold text-ink-900 underline decoration-ink-300 underline-offset-4 hover:decoration-brand-500" href="/technologies">
            See the full stack →
          </Link>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {technologyCategories.map((group) => (
            <article className="rounded-card border border-ink-200 bg-ink-50 p-6" key={group.category}>
              <Heading className="!text-lg" level={3} size="sm">{group.category}</Heading>
              <ul className="mt-4 flex flex-wrap gap-2" role="list">
                {group.technologies.map((technology) => (
                  <li
                    className="rounded-md border border-ink-200 bg-white px-2.5 py-1 text-xs font-medium text-ink-700"
                    key={technology}
                  >
                    {technology}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
