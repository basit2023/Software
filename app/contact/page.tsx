import type { Metadata } from "next";
import Link from "next/link";
import { InteriorPageHero } from "@/components/company/interior-page-hero";
import { NextStepsSection } from "@/components/home/next-steps-section";
import { ContactForm } from "@/components/forms/lead-forms";
import { Button, Container, Heading, Section } from "@/components/ui";
import { companyConfig } from "@/config/company";
import { createPageMetadata } from "@/lib/page-metadata";
import type { ConversionEvent } from "@/types/analytics";

export const metadata: Metadata = createPageMetadata({
  title: "Contact Us - Talk to a Software Development Expert",
  description:
    "Contact Codevera about your website, mobile app or custom software project. Message us on WhatsApp, email, or the contact form and get a reply within 24 hours.",
  path: "/contact",
});

type ContactMethodProps = Readonly<{
  label: string;
  value: string | null;
  href?: string | null;
  external?: boolean;
  conversionEvent?: ConversionEvent;
}>;

function ContactMethod({
  label,
  value,
  href,
  external = false,
  conversionEvent,
}: ContactMethodProps) {
  if (!value) return null;

  return (
    <div className="rounded-card border border-ink-200 bg-white p-5 shadow-card">
      <dt className="text-xs font-bold uppercase tracking-[0.12em] text-ink-500">
        {label}
      </dt>
      <dd className="mt-2 break-words text-sm font-semibold text-ink-900">
        {value && href ? (
          href.startsWith("/") ? (
            <Link className="text-brand-700 hover:text-brand-800" href={href}>
              {value}
            </Link>
          ) : (
            <a
              className="text-brand-700 hover:text-brand-800"
              data-conversion-event={conversionEvent}
              href={href}
              rel={external ? "noopener noreferrer" : undefined}
              target={external ? "_blank" : undefined}
            >
              {value}
            </a>
          )
        ) : (
          <span>{value}</span>
        )}
      </dd>
    </div>
  );
}

export default function ContactPage() {
  const { contact } = companyConfig;

  return (
    <main id="main-content">
      <InteriorPageHero
        description={`Tell us about your idea, question or project. Our team replies ${companyConfig.responseTime}, usually with next steps and a rough estimate.`}
        eyebrow="Contact"
        path="/contact"
        schemaTitle="Contact Our Software Development Team"
        title="Start a practical conversation about your software needs"
      />

      <Section spacing="lg">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
            <aside aria-labelledby="direct-contact-heading">
              <p className="text-sm font-medium text-brand-700">
                Direct contact
              </p>
              <Heading className="mt-4" id="direct-contact-heading" level={2} size="md">
                Reach us instantly
              </Heading>
              <p className="mt-4 leading-7 text-ink-600">
                Prefer a quick chat? Message us on WhatsApp or email us directly. We reply {companyConfig.responseTime}.
              </p>
              <dl className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                <ContactMethod
                  conversionEvent="email_click"
                  href={contact.email ? `mailto:${contact.email}` : null}
                  label="Email"
                  value={contact.email}
                />
                <ContactMethod
                  conversionEvent="phone_click"
                  href={contact.phoneHref ? `tel:${contact.phoneHref}` : null}
                  label="Phone"
                  value={contact.phoneDisplay}
                />
                <ContactMethod
                  conversionEvent="whatsapp_click"
                  external
                  href={contact.whatsappHref}
                  label="WhatsApp"
                  value={contact.whatsappHref ? "Open WhatsApp" : null}
                />
                <ContactMethod
                  external
                  href={contact.mapsHref}
                  label="Location"
                  value={contact.location}
                />
                <ContactMethod label="Business hours" value={contact.businessHours} />
              </dl>

              <div className="mt-7 rounded-card bg-ink-950 p-6 text-white">
                <Heading level={3} size="sm">Have a defined project?</Heading>
                <p className="mt-3 text-sm leading-6 text-ink-300">
                  The quote form collects scope, budget, and timeline context in one place.
                </p>
                <Button className="mt-5" conversionEvent="request_quote_click" href="/quote" variant="inverseOutline">
                  Request a Quote
                </Button>
              </div>
            </aside>

            <section aria-labelledby="contact-form-heading" className="rounded-card border border-ink-200 bg-white p-6 shadow-card sm:p-8 lg:p-10">
              <Heading id="contact-form-heading" level={2} size="md">Send a message</Heading>
              <p className="mt-3 text-sm leading-6 text-ink-600">
                Do not send passwords, API keys, payment information, health information, or other sensitive data through this form.
              </p>
              <div className="mt-8">
                <ContactForm />
              </div>
            </section>
          </div>
        </Container>
      </Section>
      <NextStepsSection tone="muted" />
    </main>
  );
}
