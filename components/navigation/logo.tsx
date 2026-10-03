import Link from "next/link";
import { companyConfig } from "@/config/company";
import { cn } from "@/lib/utils";

type LogoProps = Readonly<{
  className?: string;
  tone?: "light" | "dark";
}>;

export function Logo({ className, tone = "light" }: LogoProps) {
  return (
    <Link
      aria-label="Home"
      className={cn(
        "inline-flex shrink-0 items-center gap-2.5 rounded-md",
        tone === "dark" ? "text-white" : "text-ink-950",
        className,
      )}
      href="/"
    >
      <span
        aria-hidden="true"
        className={cn(
          "grid size-9 place-items-center rounded-lg shadow-sm",
          tone === "dark"
            ? "bg-white text-ink-950"
            : "bg-ink-950 text-white",
        )}
      >
        <svg
          className="size-5"
          fill="none"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="m7.25 7.5 4.75-3 4.75 3v9L12 19.5l-4.75-3v-9Z"
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <path
            d="m8.25 8.1 3.75 2.35 3.75-2.35M12 10.45v4.8"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.75"
          />
        </svg>
      </span>
      <span className="text-sm font-bold uppercase tracking-[0.12em]">
        {companyConfig.name}
      </span>
    </Link>
  );
}
