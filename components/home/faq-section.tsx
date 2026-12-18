import { JsonLd } from "@/components/seo/json-ld";
import { Container, Heading, Section } from "@/components/ui";
import { frequentlyAskedQuestions } from "@/data/home";
import { SectionHeading } from "./section-heading";

export function FAQSection() {
  return (
    <Section id="faq" spacing="lg">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: frequentlyAskedQuestions.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: { "@type": "Answer", text: item.answer },
          })),
        }}
      />
      <Container>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-20">
          <SectionHeading
            description="Straight answers about cost, timelines, ownership, and how we work. Have another question? Use the chat button."
            eyebrow="FAQ"
            title="Frequently asked questions"
          />
          <div className="divide-y divide-ink-200 border-y border-ink-200">
            {frequentlyAskedQuestions.map((item) => (
              <details className="group py-1" key={item.question}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 rounded-md py-5 font-semibold text-ink-900 [&::-webkit-details-marker]:hidden">
                  <Heading level={3} size="sm">{item.question}</Heading>
                  <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full border border-ink-300 text-lg font-normal text-ink-600 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="max-w-2xl pb-6 pr-12 text-sm leading-7 text-ink-600">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
