import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";
import type { VisualTone } from "@/types/ui";

export type SectionProps = HTMLAttributes<HTMLElement> & {
  spacing?: "sm" | "md" | "lg";
  tone?: VisualTone;
};

const spacings = {
  sm: "py-12 sm:py-16",
  md: "py-16 sm:py-20 lg:py-24",
  lg: "py-20 sm:py-24 lg:py-32",
};

const tones: Record<VisualTone, string> = {
  default: "bg-white text-ink-900",
  muted: "bg-ink-50 text-ink-900",
  dark: "bg-ink-950 text-white",
};

export function Section({
  className,
  spacing = "md",
  tone = "default",
  ...props
}: SectionProps) {
  return (
    <section
      className={cn(spacings[spacing], tones[tone], className)}
      {...props}
    />
  );
}
