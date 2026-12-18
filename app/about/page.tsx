import Image from "next/image";
import Link from "next/link";
import { ContactCta } from "@/components/company/contact-cta";
import { ContentCardGrid } from "@/components/company/content-card-grid";
import { InteriorPageHero } from "@/components/company/interior-page-hero";
import { SectionHeading } from "@/components/home/section-heading";
import { Container, Section } from "@/components/ui";
import { companyConfig } from "@/config/company";
import { developmentPhilosophy } from "@/data/company-content";
import { services } from "@/data/services";
import { createPageMetadata } from "@/lib/page-metadata";
import office from "@/public/images/photos/office.jpg";

export const metadata = createPageMetadata({
  title: "About Us - Software Studio for Web, Mobile & Business Systems",
  description:
    "Codevera is a software studio that builds CRMs, HR systems, web portals, websites and mobile apps for businesses. Learn how we work and what we stand for.",
  path: "/about",
});

const builtSoFar = [
  { label: "Sales CRM with automatic lead distribution", href: "/portfolio/sales-crm-lead-distribution" },
  { label: "HR management system (HRM)", href: "/portfolio/hrm-system" },
  { label: "News & media website", href: "/portfolio/news-website" },
  { label: "Job posting portal", href: "/portfolio/job-portal" },
  { label: "Online file converter", href: "/portfolio/online-file-converter" },
  { label: "Mobile apps for Android & iOS", href: "/services/mobile-app-development" },
  { label: "WordPress websites & WooCommerce stores", href: "/portfolio/wordpress-websites" },
] as const;

export default function AboutPage() {
  return (
    <main id="main-content">
      <InteriorPageHero
        breadcrumbLabel="About"
        description={companyConfig.description}
        eyebrow={`About ${companyConfig.name}`}
        path="/about"
        schemaTitle="About Codevera"
        title="A small studio that builds software businesses run on"
      />

      <Section spacing="lg">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-photo)] bg-ink-200">
              <Image
                alt="Bright open-plan office with desks and a green plant wall"
                className="object-cover"
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 50vw, 100vw"
                src={office}
              />
            </div>
            <div>
              <SectionHeading eyebrow="Our story" title="Built by developers who like solving real problems" />
              <div className="mt-6 space-y-5 text-base leading-8 text-ink-600 sm:text-lg">
                <p>
                  {companyConfig.name} started with a simple idea: businesses deserve software that
                  fits the way they work, not the other way round. We have built sales CRMs, HR
                  systems, job and news portals, online tools, mobile apps and a long list of
                  WordPress websites.
                </p>
                <p>
                  {companyConfig.mission ??
                    "We stay deliberately small and senior. You talk directly to the people designing and building your product, get honest advice on what to build first, and receive software you fully own."}
                </p>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section spacing="lg" tone="muted">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <SectionHeading
              description="Client names stay private under NDA, but here is the kind of work we deliver."
              eyebrow="What we've built"
              title="Real systems, in daily use"
            />
            <ul className="border-t border-ink-200" role="list">
              {builtSoFar.map((item) => (
                <li className="border-b border-ink-200" key={item.label}>
                  <Link className="group flex items-center justify-between gap-6 py-4" href={item.href}>
                    <span className="font-display text-lg font-semibold tracking-[-0.02em] text-ink-950 group-hover:text-brand-600">
                      {item.label}
                    </span>
                    <span aria-hidden="true" className="text-ink-400 group-hover:text-brand-600">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      <Section spacing="lg">
        <Container>
          <SectionHeading eyebrow="How we think" title="What you can expect from us" />
          <div className="mt-12">
            <ContentCardGrid items={developmentPhilosophy} />
          </div>
        </Container>
      </Section>

      <Section className="border-t border-ink-200" spacing="lg">
        <Container>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading eyebrow="Services" title="How we can help" />
            <Link
              className="shrink-0 rounded-md text-sm font-semibold text-ink-900 underline decoration-ink-300 underline-offset-4 hover:decoration-brand-500"
              href="/services"
            >
              All services
            </Link>
          </div>
          <ul className="mt-10 grid gap-x-10 border-t border-ink-200 md:grid-cols-2" role="list">
            {services.slice(0, 6).map((service) => (
              <li className="border-b border-ink-200" key={service.slug}>
                <Link className="group block py-5" href={`/services/${service.slug}`}>
                  <span className="block font-display text-lg font-semibold tracking-[-0.02em] text-ink-950 group-hover:text-brand-600">
                    {service.name}
                  </span>
                  <span className="mt-1 block text-sm leading-6 text-ink-600">{service.summary}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <ContactCta
        description="Tell us about your business and what you want to build. We will reply with honest advice and a free estimate."
        secondaryHref="/portfolio"
        secondaryLabel="See our work"
        title="Let's talk about your project"
      />
    </main>
  );
}
