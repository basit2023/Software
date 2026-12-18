import Link from "next/link";
import { Container, Section } from "@/components/ui";
import { homeServices } from "@/data/home";
import { SectionHeading } from "./section-heading";

export function ServicesSection() {
  return (
    <Section id="services" spacing="lg">
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            description="One team for design, development and long-term support, so nothing gets lost between agencies."
            eyebrow="What we do"
            title="Services for every stage of your product"
          />
          <Link
            className="shrink-0 rounded-md text-sm font-semibold text-ink-900 underline decoration-ink-300 underline-offset-4 hover:decoration-brand-500"
            href="/services"
          >
            All services
          </Link>
        </div>

        <ul className="mt-12 grid gap-x-10 border-t border-ink-200 md:grid-cols-2" role="list">
          {homeServices.map((service) => (
            <li className="border-b border-ink-200" key={service.href}>
              <Link
                className="group flex items-start justify-between gap-6 py-6"
                href={service.href}
              >
                <span>
                  <span className="block font-display text-xl font-semibold tracking-[-0.02em] text-ink-950 group-hover:text-brand-600">
                    {service.title}
                  </span>
                  <span className="mt-1.5 block text-sm leading-6 text-ink-600">
                    {service.description}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="mt-1 grid size-9 shrink-0 place-items-center rounded-full border border-ink-200 text-ink-700 transition-colors group-hover:border-brand-500 group-hover:bg-brand-500 group-hover:text-white"
                >
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
