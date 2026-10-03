import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Container } from "./container";
import { Heading } from "./heading";

export type CTAProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: ReactNode;
  className?: string;
};

export function CTA({
  eyebrow,
  title,
  description,
  actions,
  className,
}: CTAProps) {
  return (
    <section
      aria-labelledby="cta-heading"
      className={cn("bg-ink-950 py-16 text-white sm:py-20", className)}
    >
      <Container>
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            {eyebrow ? (
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.14em] text-brand-300">
                {eyebrow}
              </p>
            ) : null}
            <Heading id="cta-heading" level={2} size="lg">
              {title}
            </Heading>
            {description ? (
              <p className="mt-4 max-w-2xl text-base text-ink-300 sm:text-lg">
                {description}
              </p>
            ) : null}
          </div>
          {actions ? (
            <div className="flex shrink-0 flex-wrap gap-3">{actions}</div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
