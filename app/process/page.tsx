import { ContactCta } from "@/components/company/contact-cta";
import { InteriorPageHero } from "@/components/company/interior-page-hero";
import { SectionHeading } from "@/components/home/section-heading";
import { Container, Heading, Section } from "@/components/ui";
import { processSteps } from "@/data/company-content";
import { createPageMetadata } from "@/lib/page-metadata";

export const metadata = createPageMetadata({
  title: "Software Development Process",
  description:
    "Review a practical software delivery process covering discovery, requirements, planning, design, development, testing, deployment, and maintenance.",
  path: "/process",
});

export default function ProcessPage() {
  return (
    <main id="main-content">
      <InteriorPageHero
        description="A useful delivery process makes decisions, responsibilities, risks, and review points visible from the first conversation through ongoing maintenance."
        eyebrow="Development process"
        path="/process"
        schemaTitle="Software Development Process"
        title="A transparent path from problem definition to production"
      />

      <Section spacing="lg">
        <Container>
          <SectionHeading
            description="The exact activities should adapt to the product, but each stage has a distinct purpose and a reviewable output."
            eyebrow="Eight stages"
            title="What each stage is designed to accomplish"
          />
          <ol className="mt-12 space-y-5" role="list">
            {processSteps.map((step, index) => (
              <li
                className="grid gap-5 rounded-card border border-ink-200 bg-white p-6 shadow-card md:grid-cols-[4rem_1fr_0.7fr] md:items-start md:p-8"
                key={step.title}
              >
                <span className="grid size-12 place-items-center rounded-full bg-brand-50 text-sm font-bold text-brand-700">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <Heading level={3} size="md">{step.title}</Heading>
                  <p className="mt-3 leading-7 text-ink-600">{step.description}</p>
                </div>
                <div className="rounded-lg bg-ink-50 p-4">
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-ink-500">Expected output</p>
                  <p className="mt-2 text-sm leading-6 text-ink-700">{step.deliverable}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Section spacing="lg" tone="muted">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-20">
            <SectionHeading
              description="Scope, risk, existing systems, regulatory needs, and stakeholder availability all affect the right level of ceremony."
              eyebrow="Adaptable by design"
              title="The process should fit the work"
            />
            <div className="space-y-5 leading-7 text-ink-600">
              <p>
                A small website and a business-critical application should not carry the same planning burden. The stages remain useful, while their depth and documentation can change.
              </p>
              <p>
                Any proposal should explain which stages apply, who participates, what will be reviewed, and what evidence is required before release.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <ContactCta
        description="Bring the business objective and any known constraints. The first stage is designed to turn that context into a practical next step."
        title="Start with discovery, not assumptions"
      />
    </main>
  );
}
