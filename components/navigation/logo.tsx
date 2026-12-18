import Link from "next/link";
import { companyConfig } from "@/config/company";
import { cn } from "@/lib/utils";
import { LogoMark } from "./logo-mark";

type LogoProps = Readonly<{
  className?: string;
  tone?: "light" | "dark";
}>;

export function Logo({ className, tone = "light" }: LogoProps) {
  return (
    <Link
      aria-label={`${companyConfig.name} home`}
      className={cn(
        "inline-flex shrink-0 items-center gap-2.5 rounded-md",
        tone === "dark" ? "text-white" : "text-ink-950",
        className,
      )}
      href="/"
    >
      <LogoMark className="size-9" tone={tone} />
      <span className="font-display text-[1.4rem] font-semibold lowercase leading-none tracking-[-0.04em]">
        {companyConfig.name}
        <span className="text-brand-500">.</span>
      </span>
    </Link>
  );
}
