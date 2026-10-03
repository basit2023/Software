import Link from "next/link";
import { Container, Heading, Section } from "@/components/ui";
import { SectionHeading } from "./section-heading";

export function CaseStudiesSection() {
  return (
    <Section tone="muted">
      <Container>
        <SectionHeading
          description="Detailed case studies require approved project context, deliverables, and outcomes. None are fabricated for presentation."
          eyebrow="Case studies"
          title="Proof should be specific and verifiable"
        />
        <div className="mt-10 rounded-card border border-dashed border-ink-300 bg-white px-6 py-10 sm:px-10">
          <Heading level={3} size="sm">
            Verified case studies are being prepared
          </Heading>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-ink-600">
            Approved studies will explain the problem, scope, solution, delivery approach,
            and measurable results without exposing confidential client information.
          </p>
          <Link className="mt-6 inline-flex rounded-sm text-sm font-semibold text-brand-700 hover:text-brand-800" href="/portfolio">
            Visit the portfolio overview →
          </Link>
        </div>
      </Container>
    </Section>
  );
}
