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
      "Meet verified team members as profiles become available and review the communication and delivery principles intended to guide project collaboration.",
    path: "/team",
  });

  return teamMembers.length > 0
    ? metadata
    : { ...metadata, robots: { index: false, follow: true } };
}

export default function TeamPage() {
  // Team section is hidden until real profiles are added to data/company-content.ts.
  if (teamMembers.length === 0) notFound();

  return (
    <main id="main-content">
      <InteriorPageHero
        description="Team information should help a prospective client understand who is responsible for the work. Profiles are published only when the people and details are real and approved."
        eyebrow="Team"
        path="/team"
        schemaTitle="Software Development Team"
        title="Real people, published with permission"
      />

      <Section spacing="lg">
        <Container>
          <SectionHeading
            description="No names, roles, biographies, headshots, or team-size claims have been supplied yet."
            eyebrow="People"
            title={teamMembers.length > 0 ? "Meet the team" : "Verified profiles are not yet available"}
          />
          {teamMembers.length > 0 ? (
            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {teamMembers.map((member) => (
                <article className="rounded-card border border-ink-200 bg-white p-7 shadow-card" key={member.name}>
                  <Heading level={3} size="sm">{member.name}</Heading>
                  <p className="mt-2 text-sm font-semibold text-brand-700">{member.role}</p>
                  <p className="mt-4 text-sm leading-6 text-ink-600">{member.biography}</p>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-card border border-dashed border-ink-300 bg-ink-50 p-8 sm:p-10">
              <Heading level={3} size="md">Team details awaiting approval</Heading>
              <p className="mt-4 max-w-2xl leading-7 text-ink-600">
                This section is ready for real profiles. It intentionally does not use stock identities, fictional biographies, or unsupported staffing numbers.
              </p>
            </div>
          )}
        </Container>
      </Section>

      <Section spacing="lg" tone="muted">
        <Container>
          <SectionHeading
            description="These principles set useful expectations without making claims about an unverified team structure."
            eyebrow="How collaboration should work"
            title="Clear ownership and reviewable decisions"
          />
          <div className="mt-12">
            <ContentCardGrid items={collaborationPrinciples} />
          </div>
        </Container>
      </Section>

      <ContactCta
        description="Ask who would own delivery, how communication would work, and what review points a proposed engagement would include."
        secondaryHref="/process"
        secondaryLabel="View the Process"
        title="Discuss the people and responsibilities your project needs"
      />
    </main>
  );
}
import type { Metadata } from "next";
