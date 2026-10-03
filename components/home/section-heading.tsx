import { Badge, Heading } from "@/components/ui";
import { cn } from "@/lib/utils";

type SectionHeadingProps = Readonly<{
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  inverse?: boolean;
}>;

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  inverse = false,
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center")}>
      <Badge variant={inverse ? "outline" : "brand"}>{eyebrow}</Badge>
      <Heading className="mt-5" level={2} size="lg">
        {title}
      </Heading>
      {description ? (
        <p
          className={cn(
            "mt-5 text-base leading-7 sm:text-lg",
            inverse ? "text-ink-300" : "text-ink-600",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
