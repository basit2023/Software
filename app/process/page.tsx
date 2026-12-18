import { ContactCta } from "@/components/company/contact-cta";
import { InteriorPageHero } from "@/components/company/interior-page-hero";
import { SectionHeading } from "@/components/home/section-heading";
import { Container, Heading, Section } from "@/components/ui";
import { processSteps } from "@/data/company-content";
import { createPageMetadata } from "@/lib/page-metadata";

export const metadata = createPageMetadata({
  title: "Our Process - How We Build Your Software",
  description:
    "How Codevera takes your project from a free discovery call to launch and support: scope and estimate, design, weekly demos, testing, launch and ongoing support.",
  path: "/process",
});

export default function ProcessPage() {
  return (
    <main id="main-content">
      <InteriorPageHero
        description="No black boxes. You always know what we are working on, what comes next, and what it costs, from the first call to long after launch."
        eyebrow="Our process"
        path="/process"
        schemaTitle="Software Development Process"
        title="How we take your idea from first call to launch"
      />

      <Section spacing="lg">
        <Container>
          <SectionHeading
            description="Every project follows the same proven steps. Smaller projects simply move through them faster."
            eyebrow="Step by step"
            title="What happens at each stage"
          />
          <ol className="mt-12 border-t border-ink-200" role="list">
            {processSteps.map((step, index) => (
              <li
                className="grid gap-5 border-b border-ink-200 py-8 md:grid-cols-[4rem_1fr_0.7fr] md:items-start"
                key={step.title}
              >
                <span className="pt-1 font-mono text-sm text-ink-400">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <Heading level={3} size="md">{step.title}</Heading>
                  <p className="mt-3 leading-7 text-ink-600">{step.description}</p>
                </div>
                <div className="rounded-lg bg-ink-50 p-4">
                  <p className="text-xs font-medium text-ink-500">You get</p>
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
              description="A five-page website does not need the same paperwork as a company-wide CRM."
              eyebrow="Flexible"
              title="The process fits the project"
            />
            <div className="space-y-5 leading-7 text-ink-600">
              <p>
                For a business website, discovery and design can take a few days. For a CRM or HR system, we spend more time mapping your workflows, because getting them right saves weeks later.
              </p>
              <p>
                Your proposal will spell out exactly which steps apply, who is involved from our side, and when you will see each part of the work.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <ContactCta
        description="Step one is a free call. Tell us what you want to build and we will take it from there."
        title="Ready for step one?"
      />
    </main>
  );
}
