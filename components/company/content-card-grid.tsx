import { Card, Heading } from "@/components/ui";
import type { ContentCard } from "@/types/company-content";

type ContentCardGridProps = Readonly<{
  items: readonly ContentCard[];
  headingLevel?: 2 | 3;
  numbered?: boolean;
}>;

export function ContentCardGrid({
  items,
  headingLevel = 3,
  numbered = false,
}: ContentCardGridProps) {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {items.map((item, index) => (
        <Card className="h-full" key={item.title}>
          {numbered ? (
            <span className="text-xs font-bold text-brand-700">
              {String(index + 1).padStart(2, "0")}
            </span>
          ) : null}
          <Heading className={numbered ? "mt-4" : undefined} level={headingLevel} size="sm">
            {item.title}
          </Heading>
          <p className="mt-3 text-sm leading-6 text-ink-600">{item.description}</p>
        </Card>
      ))}
    </div>
  );
}
