import Link from "next/link";
import { ContactCta } from "@/components/company/contact-cta";
import { InteriorPageHero } from "@/components/company/interior-page-hero";
import { SectionHeading } from "@/components/home/section-heading";
import { Container, Heading, Section } from "@/components/ui";
import { companyConfig } from "@/config/company";
import { openPositions } from "@/data/company-content";
import { createPageMetadata } from "@/lib/page-metadata";

export const metadata = createPageMetadata({
  title: "Software Development Careers",
  description:
    "View verified software development openings when available, or learn how to send a general careers inquiry without relying on fictional job listings.",
  path: "/careers",
});

const careersContactHref = companyConfig.contact.email
  ? `mailto:${companyConfig.contact.email}?subject=Careers%20inquiry`
  : "/contact";

export default function CareersPage() {
  return (
    <main id="main-content">
      <InteriorPageHero
        description="Open roles should be current, specific, and clear about the work and application path. Only confirmed opportunities will be listed here."
        eyebrow="Careers"
        path="/careers"
        schemaTitle="Software Development Careers"
        title="Explore verified opportunities to work with the company"
      />

      <Section spacing="lg">
        <Container>
          <SectionHeading
            description="Roles appear only after their title, engagement type, location, responsibilities, and application route are confirmed."
            eyebrow="Open positions"
            title={openPositions.length > 0 ? "Current opportunities" : "No verified openings are published right now"}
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
              <Heading level={3} size="md">Job listings awaiting confirmed vacancies</Heading>
              <p className="mt-4 max-w-2xl leading-7 text-ink-600">
                There are no approved positions to advertise. This page will not display evergreen or fictional vacancies simply to appear active.
              </p>
            </div>
          )}
        </Container>
      </Section>

      <Section spacing="lg" tone="muted">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-20">
            <SectionHeading
              eyebrow="General inquiry"
              title="Interested in future opportunities?"
              description="A concise introduction can be shared for future consideration. Sending an inquiry does not imply an active vacancy or guarantee a response."
            />
            <div className="rounded-card border border-ink-200 bg-white p-7 shadow-card">
              <Heading level={3} size="sm">What to include</Heading>
              <ul className="mt-5 space-y-3 text-sm leading-6 text-ink-600">
                <li>Your area of work and the type of role you are seeking</li>
                <li>A portfolio, profile, or examples you are permitted to share</li>
                <li>Your location, availability, and preferred working arrangement</li>
              </ul>
              <Link className="mt-6 inline-flex font-semibold text-brand-700 hover:text-brand-800" href={careersContactHref}>
                Send a general careers inquiry <span aria-hidden="true" className="ml-2">→</span>
              </Link>
            </div>
          </div>
        </Container>
      </Section>

      <ContactCta
        description="Use the general contact route for questions about future opportunities. Confirmed vacancies will be listed separately on this page."
        eyebrow="Careers contact"
        title="Keep the conversation factual and direct"
      />
    </main>
  );
}
