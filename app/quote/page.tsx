import type { Metadata } from "next";
import { InteriorPageHero } from "@/components/company/interior-page-hero";
import { NextStepsSection } from "@/components/home/next-steps-section";
import { QuoteForm } from "@/components/forms/lead-forms";
import { Container, Heading, Section } from "@/components/ui";
import { createPageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Get a Free Quote for Your Website, App or Software",
  description:
    "Tell Codevera about your website, mobile app, or custom software project and get a free, detailed estimate with timeline and cost. NDA available on request.",
  path: "/quote",
});

export default function QuotePage() {
  return (
    <main id="main-content">
      <InteriorPageHero
        description="Share what you know so far. It is fine if budget or technical details are still open; we will help you figure them out. Free and no obligation."
        eyebrow="Free quote"
        path="/quote"
        schemaTitle="Request a Software Project Quote"
        title="Get a free quote for your project"
      />

      <Section spacing="lg">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.68fr_1.32fr] lg:items-start lg:gap-16">
            <aside className="lg:sticky lg:top-28" aria-labelledby="quote-guidance-heading">
              <p className="text-sm font-medium text-brand-700">
                Before you submit
              </p>
              <Heading className="mt-4" id="quote-guidance-heading" level={2} size="md">
                A few tips for a faster, more accurate quote
              </Heading>
              <p className="mt-4 leading-7 text-ink-600">
                We read every request personally and reply with questions, ideas and an estimate. It&rsquo;s free and there&rsquo;s no obligation.
              </p>
              <ul className="mt-7 space-y-4" role="list">
                {[
                  "Tell us what the website, app or system should do and who will use it.",
                  "List your must-have features first; nice-to-haves can come later.",
                  "Mention any tools it should connect to, such as payments or WhatsApp.",
                  "Not sure about budget or timeline? Just pick ‘Not defined yet’.",
                ].map((item) => (
                  <li className="flex gap-3 text-sm leading-6 text-ink-700" key={item}>
                    <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-brand-600" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-8 rounded-lg border border-brand-200 bg-brand-50 p-5 text-sm leading-6 text-ink-700">
                Your information stays private. Tick the NDA box below if you&rsquo;d like us to sign one before discussing details.
              </div>
            </aside>

            <section aria-labelledby="quote-form-heading" className="rounded-card border border-ink-200 bg-white p-6 shadow-card sm:p-8 lg:p-10">
              <Heading id="quote-form-heading" level={2} size="md">Project details</Heading>
              <p className="mt-3 text-sm leading-6 text-ink-600">
                Takes about 2 minutes. We usually reply within one business day.
              </p>
              <div className="mt-8">
                <QuoteForm />
              </div>
            </section>
          </div>
        </Container>
      </Section>
      <NextStepsSection tone="muted" />
    </main>
  );
}
