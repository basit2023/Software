import Link from "next/link";
import { ContactCta } from "@/components/company/contact-cta";
import { ContentCardGrid } from "@/components/company/content-card-grid";
import { InteriorPageHero } from "@/components/company/interior-page-hero";
import { SectionHeading } from "@/components/home/section-heading";
import { Badge, Container, Heading, Section } from "@/components/ui";
import { companyConfig } from "@/config/company";
import { developmentPhilosophy, teamMembers, technologyCategories } from "@/data/company-content";
import { services } from "@/data/services";
import { createPageMetadata } from "@/lib/page-metadata";

export const metadata = createPageMetadata({
  title: "About Our Software Development Company",
  description:
    "Learn about the company, its working mission, software services, development philosophy, verified technology stack, and published team information.",
  path: "/about",
});

const companyIntroduction =
  companyConfig.description ??
  `${companyConfig.name} is being established as a software development company focused on clear product decisions, maintainable implementation, and responsible delivery.`;

export default function AboutPage() {
  const verifiedTechnologies = technologyCategories.flatMap(
    (category) => category.technologies,
  );

  return (
    <main id="main-content">
      <InteriorPageHero
        breadcrumbLabel="About"
        description={companyIntroduction}
        eyebrow={`About ${companyConfig.name}`}
        path="/about"
        schemaTitle="About Our Software Development Company"
        title="Software delivery grounded in clarity and maintainability"
      />

      <Section spacing="lg">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
            <SectionHeading eyebrow="Mission" title="Build useful software on a clear foundation" />
            <div className="space-y-5 text-base leading-8 text-ink-600 sm:text-lg">
              {companyConfig.mission ? (
                <p>{companyConfig.mission}</p>
              ) : (
                <>
                  <p>
                    The working mission is to turn well-defined business needs into accessible,
                    maintainable digital products without hiding important assumptions or tradeoffs.
                  </p>
                  <p className="rounded-lg border border-dashed border-ink-300 bg-ink-50 px-4 py-3 text-sm">
                    Placeholder: replace this working statement with the approved company mission.
                  </p>
                </>
              )}
            </div>
          </div>
        </Container>
      </Section>

      <Section spacing="lg" tone="muted">
        <Container>
          <SectionHeading
            description="The service architecture is organized around distinct product and operational needs."
            eyebrow="Services"
            title="Ways the company can support a software initiative"
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 6).map((service) => (
              <Link
                className="rounded-card border border-ink-200 bg-white p-6 shadow-card transition-colors hover:border-brand-300"
                href={`/services/${service.slug}`}
                key={service.slug}
              >
                <Heading level={3} size="sm">{service.name}</Heading>
                <p className="mt-3 text-sm leading-6 text-ink-600">{service.summary}</p>
                <span className="mt-5 inline-block text-sm font-semibold text-brand-700">
                  Explore this service <span aria-hidden="true">→</span>
                </span>
              </Link>
            ))}
          </div>
          <Link className="mt-8 inline-flex font-semibold text-brand-700 hover:text-brand-800" href="/services">
            View all software services <span aria-hidden="true" className="ml-2">→</span>
          </Link>
        </Container>
      </Section>

      <Section spacing="lg">
        <Container>
          <SectionHeading
            description="These principles describe the standard this website and future delivery content are designed around."
            eyebrow="Development philosophy"
            title="Decisions that keep software useful over time"
          />
          <div className="mt-12">
            <ContentCardGrid items={developmentPhilosophy} />
          </div>
        </Container>
      </Section>

      <Section spacing="lg" tone="dark">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <SectionHeading
              description="Only tools directly verified in this project are named here. The full capability list should be expanded after company confirmation."
              eyebrow="Verified technology"
              inverse
              title="A modern web foundation"
            />
            <ul className="grid gap-3 sm:grid-cols-2" role="list">
              {verifiedTechnologies.map((technology) => (
                <li className="rounded-card border border-ink-800 bg-ink-900 p-5" key={technology}>
                  <Badge variant="outline">{technology}</Badge>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      <Section spacing="lg">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-center">
            <SectionHeading
              description="Names, roles, biographies, and photographs will be published only after they are supplied and approved."
              eyebrow="Team"
              title={teamMembers.length > 0 ? "Meet the people behind the work" : "Team profiles awaiting verified information"}
            />
            <div className="rounded-card border border-dashed border-ink-300 bg-ink-50 p-7">
              <p className="text-sm leading-6 text-ink-600">
                No team profiles are currently published. This avoids presenting fictional people or unsupported staffing claims.
              </p>
              <Link className="mt-5 inline-flex font-semibold text-brand-700" href="/team">
                View the team page <span aria-hidden="true" className="ml-2">→</span>
              </Link>
            </div>
          </div>
        </Container>
      </Section>

      <ContactCta
        description="Share the product goal, users, and constraints you already know. Discovery can address the remaining questions."
        secondaryHref="/process"
        secondaryLabel="View Our Process"
        title="Discuss a software project with a clear starting point"
      />
    </main>
  );
}
