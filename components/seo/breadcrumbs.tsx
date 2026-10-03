import Link from "next/link";
import { cn } from "@/lib/utils";

export type BreadcrumbItem = Readonly<{
  label: string;
  href?: string;
}>;

type BreadcrumbsProps = Readonly<{
  items: readonly BreadcrumbItem[];
  inverse?: boolean;
}>;

export function Breadcrumbs({ items, inverse = false }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb">
      <ol
        className={cn(
          "flex flex-wrap items-center gap-2 text-sm",
          inverse ? "text-ink-400" : "text-ink-500",
        )}
      >
        {items.map((item, index) => {
          const current = index === items.length - 1;
          return (
            <li className="flex items-center gap-2" key={`${item.label}-${index}`}>
              {index > 0 ? <span aria-hidden="true">/</span> : null}
              {item.href && !current ? (
                <Link
                  className={cn(
                    "rounded-sm font-medium",
                    inverse ? "hover:text-white" : "hover:text-ink-900",
                  )}
                  href={item.href}
                >
                  {item.label}
                </Link>
              ) : (
                <span aria-current={current ? "page" : undefined}>{item.label}</span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
