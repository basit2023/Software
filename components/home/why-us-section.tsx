import Image from "next/image";
import { companyConfig } from "@/config/company";
import { Container, Heading, Section } from "@/components/ui";
import { comparisonRows, whyChooseUs } from "@/data/home";
import teamDiscussion from "@/public/images/photos/team-discussion.jpg";
import { SectionHeading } from "./section-heading";

function Mark({ yes, label }: Readonly<{ yes: boolean; label: string }>) {
  return yes ? (
    <span className="font-semibold text-brand-600">
      ✓<span className="sr-only">Yes: {label}</span>
    </span>
  ) : (
    <span className="text-ink-300">
      –<span className="sr-only">No: {label}</span>
    </span>
  );
}

export function WhyUsSection() {
  return (
    <Section spacing="lg" tone="muted">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-photo)] bg-ink-200">
            <Image
              alt="Team members discussing a project around a table"
              className="object-cover"
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 50vw, 100vw"
              src={teamDiscussion}
            />
          </div>
          <div>
            <SectionHeading
              description={`${companyConfig.name} gives you the quality of an established agency with the speed, price and direct contact of a small senior team.`}
              eyebrow={`Why ${companyConfig.name}`}
              title="A partner you can actually reach"
            />
            <dl className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2">
              {whyChooseUs.map((item) => (
                <div key={item.title}>
                  <dt>
                    <Heading className="!text-lg" level={3} size="sm">{item.title}</Heading>
                  </dt>
                  <dd className="mt-2 text-sm leading-6 text-ink-600">{item.description}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="mt-20 overflow-x-auto rounded-[var(--radius-photo)] border border-ink-200 bg-white">
          <table className="w-full min-w-[36rem] text-left text-sm">
            <caption className="px-6 pb-2 pt-6 text-left font-display text-xl font-semibold tracking-[-0.02em] text-ink-950">
              How we compare
            </caption>
            <thead className="text-ink-500">
              <tr className="border-b border-ink-200">
                <th className="px-6 py-4 font-medium" scope="col">What you get</th>
                <th className="px-6 py-4 text-center font-semibold text-ink-950" scope="col">{companyConfig.name}</th>
                <th className="px-6 py-4 text-center font-medium" scope="col">Freelancer</th>
                <th className="px-6 py-4 text-center font-medium" scope="col">Large agency</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-100">
              {comparisonRows.map((row) => (
                <tr key={row.label}>
                  <th className="px-6 py-4 font-normal text-ink-800" scope="row">{row.label}</th>
                  <td className="bg-brand-50/60 px-6 py-4 text-center"><Mark label={row.label} yes={row.us} /></td>
                  <td className="px-6 py-4 text-center"><Mark label={row.label} yes={row.freelancer} /></td>
                  <td className="px-6 py-4 text-center"><Mark label={row.label} yes={row.agency} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Container>
    </Section>
  );
}
