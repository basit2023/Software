import { Container, Heading, Section } from "@/components/ui";

type ServiceListSectionProps = Readonly<{
  eyebrow: string;
  title: string;
  description: string;
  items: readonly string[];
  tone?: "default" | "muted";
}>;

export function ServiceListSection({
  eyebrow,
  title,
  description,
  items,
  tone = "default",
}: ServiceListSectionProps) {
  return (
    <Section tone={tone}>
      <Container>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
          <div className="max-w-xl">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-700">
              {eyebrow}
            </p>
            <Heading className="mt-4" level={2} size="lg">{title}</Heading>
            <p className="mt-5 text-base leading-7 text-ink-600">{description}</p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2" role="list">
            {items.map((item, index) => (
              <li className="flex min-h-20 items-start gap-4 rounded-card border border-ink-200 bg-white p-5" key={item}>
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-brand-50 text-xs font-bold text-brand-700">
                  {index + 1}
                </span>
                <span className="font-medium leading-6 text-ink-800">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}
