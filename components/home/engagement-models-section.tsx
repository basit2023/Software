import { Button, Container, Heading, Section } from "@/components/ui";
import { engagementModels } from "@/data/home";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./section-heading";

export function EngagementModelsSection() {
  return (
    <Section className="border-t border-ink-200" id="engagement-models" spacing="lg">
      <Container>
        <SectionHeading
          align="center"
          description="Pick the way of working that fits your budget and stage. You can switch models as your product grows."
          eyebrow="How we work with you"
          title="Flexible engagement models"
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {engagementModels.map((model) => {
            const featured = "featured" in model && model.featured;
            return (
              <article
                className={cn(
                  "relative flex flex-col rounded-card border p-7 shadow-card",
                  featured
                    ? "border-brand-500 bg-ink-950 text-white"
                    : "border-ink-200 bg-white",
                )}
                key={model.title}
              >
                {featured ? (
                  <span className="absolute -top-3 left-7 rounded-full bg-brand-600 px-3 py-1 text-xs font-semibold text-white">
                    Most popular
                  </span>
                ) : null}
                <Heading level={3} size="sm">{model.title}</Heading>
                <p className={cn("mt-2 text-sm", featured ? "text-ink-300" : "text-ink-600")}>
                  {model.bestFor}
                </p>
                <ul className="mt-6 flex-1 space-y-3 text-sm" role="list">
                  {model.points.map((point) => (
                    <li className="flex gap-3" key={point}>
                      <span aria-hidden="true" className={featured ? "text-brand-300" : "text-brand-600"}>✓</span>
                      <span className={featured ? "text-ink-100" : "text-ink-700"}>{point}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  className="mt-8"
                  conversionEvent="request_quote_click"
                  href={model.href}
                  variant={featured ? "primary" : "outline"}
                >
                  {model.cta}
                </Button>
              </article>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
