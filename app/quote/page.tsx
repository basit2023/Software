import type { Metadata } from "next";
import { InteriorPageHero } from "@/components/company/interior-page-hero";
import { QuoteForm } from "@/components/forms/lead-forms";
import { Container, Heading, Section } from "@/components/ui";
import { createPageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Request a Software Project Quote",
  description:
    "Share your software project type, budget, timeline, requirements, and contact details to begin a responsible project estimate.",
  path: "/quote",
});

export default function QuotePage() {
  return (
    <main id="main-content">
      <InteriorPageHero
        description="Provide the context already available. Unknown budget, timeline, or technical details can be identified honestly rather than guessed."
        eyebrow="Project inquiry"
        path="/quote"
        schemaTitle="Request a Software Project Quote"
        title="Request a quote for your software project"
      />

      <Section spacing="lg">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.68fr_1.32fr] lg:items-start lg:gap-16">
            <aside className="lg:sticky lg:top-28" aria-labelledby="quote-guidance-heading">
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-700">
                Before you submit
              </p>
              <Heading className="mt-4" id="quote-guidance-heading" level={2} size="md">
                Useful context produces a more responsible next step
              </Heading>
              <p className="mt-4 leading-7 text-ink-600">
                A final cost or delivery date should follow requirements review. This form starts that assessment; it is not an automatic estimate or binding proposal.
              </p>
              <ul className="mt-7 space-y-4" role="list">
                {[
                  "Explain the business problem and intended users.",
                  "Separate essential features from later ideas.",
                  "Mention existing systems and required integrations.",
                  "Choose ‘not defined yet’ when information is genuinely unknown.",
                ].map((item) => (
                  <li className="flex gap-3 text-sm leading-6 text-ink-700" key={item}>
                    <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-brand-600" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-8 rounded-lg border border-brand-200 bg-brand-50 p-5 text-sm leading-6 text-ink-700">
                Please do not include credentials, API keys, regulated personal data, payment information, or confidential source code.
              </div>
            </aside>

            <section aria-labelledby="quote-form-heading" className="rounded-card border border-ink-200 bg-white p-6 shadow-card sm:p-8 lg:p-10">
              <Heading id="quote-form-heading" level={2} size="md">Project details</Heading>
              <p className="mt-3 text-sm leading-6 text-ink-600">
                Required information is validated in your browser and checked again securely on the server.
              </p>
              <div className="mt-8">
                <QuoteForm />
              </div>
            </section>
          </div>
        </Container>
      </Section>
    </main>
  );
}
