import type { HTMLAttributes } from "react";
import { createElement } from "react";
import { cn } from "@/lib/utils";

type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;
type HeadingSize = "sm" | "md" | "lg" | "xl";

export type HeadingProps = HTMLAttributes<HTMLHeadingElement> & {
  level?: HeadingLevel;
  size?: HeadingSize;
};

const sizes: Record<HeadingSize, string> = {
  sm: "text-xl sm:text-2xl",
  md: "text-2xl sm:text-3xl",
  lg: "text-3xl leading-[1.1] sm:text-4xl lg:text-[2.75rem]",
  xl: "text-4xl leading-[1.05] sm:text-5xl lg:text-[4rem]",
};

export function Heading({
  className,
  level = 2,
  size = "lg",
  ...props
}: HeadingProps) {
  return createElement(`h${level}`, {
    className: cn(
      "text-balance font-display font-semibold tracking-[-0.03em] text-current",
      sizes[size],
      className,
    ),
    ...props,
  });
}
