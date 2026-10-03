import { ContactCta } from "@/components/company/contact-cta";
import { InteriorPageHero } from "@/components/company/interior-page-hero";
import { SectionHeading } from "@/components/home/section-heading";
import { Badge, Container, Heading, Section } from "@/components/ui";
import { technologyCategories } from "@/data/company-content";
import { createPageMetadata } from "@/lib/page-metadata";

export const metadata = createPageMetadata({
  title: "Software Development Technologies",
  description:
    "View the verified website technology stack, organized across frontend, backend, mobile, database, cloud, DevOps, AI, and development tools.",
  path: "/technologies",
});

export default function TechnologiesPage() {
  return (
    <main id="main-content">
      <InteriorPageHero
        description="Technology choices should follow product requirements, maintainability, integration needs, team capability, and operational constraints—not a trend list."
        eyebrow="Technologies"
        path="/technologies"
        schemaTitle="Software Development Technologies"
        title="A transparent view of the currently verified stack"
      />

      <Section spacing="lg">
        <Container>
          <SectionHeading
            description="Technologies shown as verified are present in this website codebase. Empty categories are intentionally retained until the company confirms its wider production experience."
            eyebrow="Capability directory"
            title="Grouped by the role each technology plays"
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {technologyCategories.map((group) => (
              <article className="rounded-card border border-ink-200 bg-white p-6 shadow-card" key={group.category}>
                <Heading level={3} size="sm">{group.category}</Heading>
                <p className="mt-3 min-h-12 text-sm leading-6 text-ink-600">{group.description}</p>
                {group.technologies.length > 0 ? (
                  <ul className="mt-5 flex flex-wrap gap-2" role="list">
                    {group.technologies.map((technology) => (
                      <li key={technology}><Badge>{technology}</Badge></li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-5 rounded-lg bg-ink-50 px-3 py-2 text-xs font-semibold text-ink-500">
                    Awaiting confirmation
                  </p>
                )}
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section spacing="lg" tone="muted">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <SectionHeading eyebrow="Selection criteria" title="How a stack should be evaluated" />
            <ul className="grid gap-4 sm:grid-cols-2" role="list">
              {[
                "Fit for the product and its users",
                "Security and data responsibilities",
                "Maintainability and team capability",
                "Integration and deployment constraints",
                "Performance and accessibility needs",
                "Long-term support and ownership",
              ].map((criterion) => (
                <li className="rounded-lg border border-ink-200 bg-white p-4 text-sm font-semibold text-ink-700" key={criterion}>
                  {criterion}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      <ContactCta
        description="Describe the product, its users, integrations, and constraints. Technology recommendations can then be based on the work itself."
        secondaryHref="/services"
        secondaryLabel="Explore Services"
        title="Choose technology after defining the problem"
      />
    </main>
  );
}
