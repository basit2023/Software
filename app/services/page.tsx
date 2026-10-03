import type { Metadata } from "next";
import Link from "next/link";
import { Button, Container, Heading, Section } from "@/components/ui";
import { services } from "@/data/services";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { PageStructuredData } from "@/components/seo/page-structured-data";
import { createPageMetadata } from "@/lib/page-metadata";

const title = "Software Development Services";
const description =
  "Explore web, mobile, custom software, SaaS, AI, ERP, CRM, API, UI/UX, and cloud development services organized around distinct product needs.";
const breadcrumbs = [{ label: "Home", href: "/" }, { label: "Services" }] as const;

export const metadata: Metadata = createPageMetadata({
  title,
  description,
  path: "/services",
});

export default function ServicesPage() {
  return (
    <main id="main-content">
      <PageStructuredData breadcrumbs={breadcrumbs} description={description} path="/services" title={title} />
      <section className="bg-ink-950 py-16 text-white sm:py-20 lg:py-24">
        <Container>
          <Breadcrumbs inverse items={breadcrumbs} />
          <div className="mt-8 max-w-4xl">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-300">Software development services</p>
            <Heading className="mt-5" level={1} size="xl">Focused expertise for products, platforms, and operations</Heading>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-ink-300 sm:text-xl">
              Each service addresses a different delivery problem. Pages are separated by client intent and technical scope—not created as duplicate keyword targets.
            </p>
            <Button className="mt-8" conversionEvent="start_project_click" href="/quote" size="lg">Start Your Project</Button>
          </div>
        </Container>
      </section>

      <Section spacing="lg">
        <Container>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <article className="flex flex-col rounded-card border border-ink-200 bg-white p-6 shadow-card sm:p-7" key={service.slug}>
                <span className="text-xs font-bold text-brand-700">{String(index + 1).padStart(2, "0")}</span>
                <Heading className="mt-5" level={2} size="sm">{service.name}</Heading>
                <p className="mt-3 flex-1 text-sm leading-6 text-ink-600">{service.summary}</p>
                <Link className="mt-6 inline-flex rounded-sm text-sm font-semibold text-brand-700 hover:text-brand-800" href={`/services/${service.slug}`}>
                  Explore {service.name.toLowerCase()} →
                </Link>
              </article>
            ))}
          </div>
        </Container>
      </Section>
    </main>
  );
}
