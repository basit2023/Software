import type { Metadata } from "next";
import Link from "next/link";
import { Button, Container, Heading, Section } from "@/components/ui";
import { services } from "@/data/services";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { PageStructuredData } from "@/components/seo/page-structured-data";
import { createPageMetadata } from "@/lib/page-metadata";

const title = "Software Development Services - Web, Mobile, CRM, ERP & AI";
const description =
  "Website and web app development, mobile apps, custom software, SaaS, AI, ERP, CRM, APIs, UI/UX design and cloud services from Codevera. Free consultation and quote.";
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
      <section className="border-b border-ink-200 bg-ink-50 py-16 sm:py-20 lg:py-24 text-ink-950">
        <Container>
          <Breadcrumbs items={breadcrumbs} />
          <div className="mt-8 max-w-4xl">
            <p className="text-sm font-medium text-brand-600">Services</p>
            <Heading className="mt-5" level={1} size="xl">Everything you need to design, build and run your software</Heading>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-ink-600 sm:text-xl">
              From a business website to a complete CRM or mobile app, one team handles design, development, launch and support. Pick a service to see what is included.
            </p>
            <Button className="mt-8" conversionEvent="start_project_click" href="/quote" size="lg">Get a free quote</Button>
          </div>
        </Container>
      </section>

      <Section spacing="lg">
        <Container>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <article className="flex flex-col rounded-card border border-ink-200 bg-white p-6 sm:p-7" key={service.slug}>
                <Heading level={2} size="sm">{service.name}</Heading>
                <p className="mt-3 flex-1 text-sm leading-6 text-ink-600">{service.summary}</p>
                <Link className="mt-6 inline-flex rounded-sm text-sm font-semibold text-brand-700 hover:text-brand-800" href={`/services/${service.slug}`}>
                  Learn more <span aria-hidden="true">→</span>
                </Link>
              </article>
            ))}
          </div>
        </Container>
      </Section>
    </main>
  );
}
