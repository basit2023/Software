import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContactCta } from "@/components/company/contact-cta";
import { ContentCardGrid } from "@/components/company/content-card-grid";
import { InteriorPageHero } from "@/components/company/interior-page-hero";
import { SectionHeading } from "@/components/home/section-heading";
import { Container, Heading, Section } from "@/components/ui";
import { collaborationPrinciples, teamMembers } from "@/data/company-content";
import { createPageMetadata } from "@/lib/page-metadata";

export function generateMetadata(): Metadata {
  const metadata = createPageMetadata({
    title: "Software Development Team",
    description:
      "Meet the Codevera team: the developers and designers who plan, build and support your project, and how we work with clients.",
    path: "/team",
  });

  return teamMembers.length > 0
    ? metadata
    : { ...metadata, robots: { index: false, follow: true } };
}

export default function TeamPage() {
  // The page stays hidden until real profiles are added to data/company-content.ts.
  if (teamMembers.length === 0) notFound();

  return (
    <main id="main-content">
      <InteriorPageHero
        description="The developers and designers who will plan, build and support your project."
        eyebrow="Team"
        path="/team"
        schemaTitle="Software Development Team"
        title="The people behind your project"
      />

      <Section spacing="lg">
        <Container>
          <SectionHeading
            description="You talk directly to the people doing the work, not to a salesperson."
            eyebrow="People"
            title="Meet the team"
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {teamMembers.map((member) => (
              <article className="rounded-card border border-ink-200 bg-white p-7 shadow-card" key={member.name}>
                <Heading level={3} size="sm">{member.name}</Heading>
                <p className="mt-2 text-sm font-semibold text-brand-700">{member.role}</p>
                <p className="mt-4 text-sm leading-6 text-ink-600">{member.biography}</p>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section spacing="lg" tone="muted">
        <Container>
          <SectionHeading
            description="How we keep every project clear and on track."
            eyebrow="How we work with you"
            title="Easy to reach, easy to follow"
          />
          <div className="mt-12">
            <ContentCardGrid items={collaborationPrinciples} />
          </div>
        </Container>
      </Section>

      <ContactCta
        description="Tell us about your project and we'll tell you who would work on it and how we'd keep you updated."
        secondaryHref="/process"
        secondaryLabel="View the Process"
        title="Want to know who would build your project?"
      />
    </main>
  );
}
