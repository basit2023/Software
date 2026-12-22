import { ContactCta } from "@/components/company/contact-cta";
import { ContentCardGrid } from "@/components/company/content-card-grid";
import { InteriorPageHero } from "@/components/company/interior-page-hero";
import { SectionHeading } from "@/components/home/section-heading";
import { JsonLd } from "@/components/seo/json-ld";
import { Badge, Button, Container, Heading, Section } from "@/components/ui";
import { createPageMetadata } from "@/lib/page-metadata";

const path = "/hire-developers";

export const metadata = createPageMetadata({
  title: "Hire Dedicated Developers: React, Laravel & Flutter",
  description:
    "Hire dedicated developers and offshore developers from Codevera: React, Laravel, Flutter, Node.js and Python. Staff augmentation or a full team, monthly, no long lock-in.",
  path,
});

const roles = [
  {
    title: "Hire React developers",
    description:
      "React and Next.js developers for fast web apps, dashboards and SEO-friendly websites.",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "Hire Laravel developers",
    description:
      "Laravel and PHP developers for business applications, admin panels, portals and APIs.",
    skills: ["Laravel", "PHP", "MySQL", "REST APIs"],
  },
  {
    title: "Hire Flutter developers",
    description:
      "Flutter developers who build one app for Android and iOS and publish it to both stores.",
    skills: ["Flutter", "Dart", "Firebase", "App Store & Google Play"],
  },
  {
    title: "Node.js & Python developers",
    description:
      "Backend developers for APIs, integrations, automation and AI features.",
    skills: ["Node.js", "NestJS", "Python", "FastAPI"],
  },
  {
    title: "React Native developers",
    description:
      "Mobile developers for cross-platform apps that share code with your React web app.",
    skills: ["React Native", "Expo", "TypeScript"],
  },
  {
    title: "UI/UX designers & QA",
    description:
      "Designers and testers to round out your team, so features ship looking right and working right.",
    skills: ["Figma", "Prototyping", "Manual & automated testing"],
  },
] as const;

const models = [
  {
    title: "Staff augmentation",
    description:
      "Add one or more developers to your in-house team. They join your stand-ups, use your tools and work on your backlog.",
  },
  {
    title: "Dedicated development team",
    description:
      "A full team of developers, a designer, QA and a project lead, working only on your product with monthly billing.",
  },
  {
    title: "Hourly or part-time",
    description:
      "Need help for a few weeks or a few hours a week? Hire offshore developers on an hourly basis with no long contract.",
  },
] as const;

const reasons = [
  {
    title: "Start in days, not months",
    description:
      "Skip the long hiring process. Tell us the skills you need and we can usually propose developers within a few days.",
  },
  {
    title: "Lower cost, same quality bar",
    description:
      "Offshore developers cost less than a local hire, and every developer works to our code review and testing standards.",
  },
  {
    title: "Working hours that overlap",
    description:
      "We agree shared hours with you, whether you're in the USA, UK, UAE, Saudi Arabia, Canada, Australia or Europe.",
  },
  {
    title: "You own everything",
    description:
      "All code, designs and accounts belong to you. We're happy to sign an NDA before you share any details.",
  },
] as const;

const faqs = [
  {
    question: "How quickly can I hire dedicated developers?",
    answer:
      "Usually within a few days. After a short call about your project and the skills you need, we propose developers, you can interview them, and they start once you're happy.",
  },
  {
    question: "What is the difference between staff augmentation and a dedicated team?",
    answer:
      "With staff augmentation, our developers join your existing team and you manage the work. With a dedicated team, we provide the developers, designer, QA and a project lead, and manage delivery for you.",
  },
  {
    question: "Can I interview the developers first?",
    answer:
      "Yes. You can talk to the developers before they start, so you know who is working on your product.",
  },
  {
    question: "Is there a minimum contract?",
    answer:
      "No long lock-in. Developers are hired monthly or hourly, and you can scale the team up or down as your needs change.",
  },
  {
    question: "Who owns the code?",
    answer:
      "You do. All source code, designs and accounts belong to you, and we sign an NDA on request.",
  },
] as const;

export default function HireDevelopersPage() {
  return (
    <main id="main-content">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: { "@type": "Answer", text: item.answer },
          })),
        }}
      />
      <InteriorPageHero
        description="Hire dedicated developers who join your team in days: React, Laravel, Flutter, Node.js and Python. Add one developer or a full offshore team, billed monthly, with no long lock-in."
        eyebrow="Hire Developers"
        path={path}
        schemaTitle="Hire Dedicated Developers"
        title="Hire dedicated developers for your product"
      />

      <Section spacing="lg">
        <Container>
          <SectionHeading
            description="Every developer works to the same code review and testing standards as our own projects."
            eyebrow="Who you can hire"
            title="Developers for web, mobile and backend"
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {roles.map((role) => (
              <article className="flex flex-col rounded-card border border-ink-200 bg-white p-6 shadow-card" key={role.title}>
                <Heading level={3} size="sm">{role.title}</Heading>
                <p className="mt-3 flex-1 text-sm leading-6 text-ink-600">{role.description}</p>
                <ul className="mt-5 flex flex-wrap gap-2" role="list">
                  {role.skills.map((skill) => (
                    <li key={skill}><Badge>{skill}</Badge></li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section spacing="lg" tone="muted">
        <Container>
          <SectionHeading
            description="Pick the model that fits how you work. You can switch later as your product grows."
            eyebrow="How it works"
            title="Staff augmentation or a full dedicated team"
          />
          <div className="mt-12">
            <ContentCardGrid items={models} />
          </div>
          <div className="mt-10">
            <Button conversionEvent="request_quote_click" href="/quote" size="lg">
              Tell us who you need
            </Button>
          </div>
        </Container>
      </Section>

      <Section spacing="lg">
        <Container>
          <SectionHeading
            description="Software development outsourcing works when communication is easy and the code is good. That's what we focus on."
            eyebrow="Why hire offshore developers from us"
            title="Why teams hire developers from Codevera"
          />
          <div className="mt-12">
            <ContentCardGrid items={reasons} />
          </div>
        </Container>
      </Section>

      <Section spacing="lg" tone="muted">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-20">
            <SectionHeading eyebrow="FAQ" title="Questions about hiring developers" />
            <div className="divide-y divide-ink-200 border-y border-ink-200">
              {faqs.map((item) => (
                <details className="group py-1" key={item.question}>
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-5 rounded-md py-5 font-semibold text-ink-900 [&::-webkit-details-marker]:hidden">
                    <Heading level={3} size="sm">{item.question}</Heading>
                    <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full border border-ink-300 text-lg font-normal text-ink-600 group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="max-w-2xl pb-6 pr-12 text-sm leading-7 text-ink-600">{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <ContactCta
        description="Tell us the skills you need and how many developers. We'll come back with available developers and a monthly price."
        secondaryHref="/services"
        secondaryLabel="See our services"
        title="Ready to hire developers?"
      />
    </main>
  );
}
