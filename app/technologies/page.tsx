import { ContactCta } from "@/components/company/contact-cta";
import { InteriorPageHero } from "@/components/company/interior-page-hero";
import { SectionHeading } from "@/components/home/section-heading";
import { Badge, Container, Heading, Section } from "@/components/ui";
import { technologyCategories } from "@/data/company-content";
import { createPageMetadata } from "@/lib/page-metadata";

export const metadata = createPageMetadata({
  title: "Software Development Technologies",
  description:
    "Technologies Codevera uses to build websites, web apps, mobile apps, and AI solutions: React, Next.js, Node.js, Python, Flutter, React Native, AWS, and more.",
  path: "/technologies",
});

export default function TechnologiesPage() {
  return (
    <main id="main-content">
      <InteriorPageHero
        description="We use proven, widely supported technology so your product is fast, secure, and easy to grow, and so you are never locked in to one vendor."
        eyebrow="Technologies"
        path="/technologies"
        schemaTitle="Software Development Technologies"
        title="Modern technologies for web, mobile, cloud, and AI"
      />

      <Section spacing="lg">
        <Container>
          <SectionHeading
            description="Every project gets the stack that suits its goals, budget, and growth plans. Here is what our team works with."
            eyebrow="Our tech stack"
            title="Grouped by the role each technology plays"
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {technologyCategories.map((group) => (
              <article className="rounded-card border border-ink-200 bg-white p-6 shadow-card" key={group.category}>
                <Heading level={3} size="sm">{group.category}</Heading>
                <p className="mt-3 min-h-12 text-sm leading-6 text-ink-600">{group.description}</p>
                <ul className="mt-5 flex flex-wrap gap-2" role="list">
                  {group.technologies.map((technology) => (
                    <li key={technology}><Badge>{technology}</Badge></li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section spacing="lg" tone="muted">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <SectionHeading eyebrow="How we choose" title="What decides the right stack for you" />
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
