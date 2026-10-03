import Link from "next/link";
import { Container, Heading, Section } from "@/components/ui";
import { homeServices } from "@/data/home";
import { SectionHeading } from "./section-heading";

export function ServicesSection() {
  return (
    <Section id="services" spacing="lg">
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            description="Focused services for customer-facing products, internal systems, and the infrastructure that supports them."
            eyebrow="Services"
            title="The right capability for each stage of your product"
          />
          <Link
            className="shrink-0 rounded-md text-sm font-semibold text-brand-700 hover:text-brand-800"
            href="/services"
          >
            Explore all software services →
          </Link>
        </div>

        <div className="mt-12 grid border-l border-t border-ink-200 sm:grid-cols-2 lg:grid-cols-4">
          {homeServices.map((service, index) => (
            <article
              className="group border-b border-r border-ink-200 bg-white p-6 sm:p-7"
              key={service.href}
            >
              <span className="text-xs font-bold tracking-[0.14em] text-brand-600">
                {String(index + 1).padStart(2, "0")}
              </span>
              <Heading className="mt-8" level={3} size="sm">
                {service.title}
              </Heading>
              <p className="mt-3 text-sm leading-6 text-ink-600">
                {service.description}
              </p>
              <Link
                aria-label={`Explore ${service.title}`}
                className="mt-7 inline-flex rounded-sm text-sm font-semibold text-ink-900 group-hover:text-brand-700"
                href={service.href}
              >
                Explore service <span aria-hidden="true" className="ml-2">→</span>
              </Link>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
