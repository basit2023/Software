import Link from "next/link";
import { ContactCta } from "@/components/company/contact-cta";
import { InteriorPageHero } from "@/components/company/interior-page-hero";
import { SectionHeading } from "@/components/home/section-heading";
import { Container, Heading, Section } from "@/components/ui";
import { companyConfig } from "@/config/company";
import { openPositions } from "@/data/company-content";
import { createPageMetadata } from "@/lib/page-metadata";

export const metadata = createPageMetadata({
  title: "Careers - Join Our Software Team",
  description:
    "Work with Codevera on real web, mobile and business software projects. See open roles or send us your CV for future opportunities.",
  path: "/careers",
});

const careersContactHref = companyConfig.contact.email
  ? `mailto:${companyConfig.contact.email}?subject=Careers%20inquiry`
  : "/contact";

export default function CareersPage() {
  return (
    <main id="main-content">
      <InteriorPageHero
        description="We are always happy to hear from developers, designers and testers who care about doing good work for real clients."
        eyebrow="Careers"
        path="/careers"
        schemaTitle="Software Development Careers"
        title="Build real products with us"
      />

      <Section spacing="lg">
        <Container>
          <SectionHeading
            eyebrow="Open positions"
            title={openPositions.length > 0 ? "Current openings" : "No open roles right now"}
          />

          {openPositions.length > 0 ? (
            <div className="mt-12 space-y-5">
              {openPositions.map((position) => (
                <article className="rounded-card border border-ink-200 bg-white p-7 shadow-card" key={position.title}>
                  <Heading level={3} size="md">{position.title}</Heading>
                  <p className="mt-2 text-sm font-semibold text-brand-700">
                    {position.location} · {position.engagement}
                  </p>
                  <p className="mt-4 leading-7 text-ink-600">{position.summary}</p>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-card border border-dashed border-ink-300 bg-ink-50 p-8 sm:p-10">
              <Heading level={3} size="md">We are not hiring for a specific role at the moment</Heading>
              <p className="mt-4 max-w-2xl leading-7 text-ink-600">
                But good people are always welcome. Send us your CV and portfolio and we will get in touch when a suitable role opens.
              </p>
            </div>
          )}
        </Container>
      </Section>

      <Section spacing="lg" tone="muted">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-20">
            <SectionHeading
              eyebrow="Send your CV"
              title="Interested in working with us?"
              description="Tell us a little about yourself and the kind of work you enjoy."
            />
            <div className="rounded-card border border-ink-200 bg-white p-7 shadow-card">
              <Heading level={3} size="sm">Please include</Heading>
              <ul className="mt-5 space-y-3 text-sm leading-6 text-ink-600">
                <li>Your role (for example developer, designer or QA) and experience</li>
                <li>Your CV plus a portfolio, GitHub or examples of your work</li>
                <li>Your location and availability (full-time, part-time or remote)</li>
              </ul>
              <Link className="mt-6 inline-flex font-semibold text-brand-700 hover:text-brand-800" href={careersContactHref}>
                Send your CV <span aria-hidden="true" className="ml-2">→</span>
              </Link>
            </div>
          </div>
        </Container>
      </Section>

      <ContactCta
        description="Looking to hire us for a project instead? We would love to hear about it."
        eyebrow="Have a project?"
        title="Work with us as a client"
      />
    </main>
  );
}
