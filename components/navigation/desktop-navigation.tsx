import Link from "next/link";
import type { NavigationGroup } from "@/data/navigation";
import { primaryNavigation, servicesNavigation } from "@/data/navigation";
import { ChevronDownIcon } from "./navigation-icons";

const navLinkClasses =
  "rounded-md px-2.5 py-2 text-sm font-medium text-ink-700 transition-colors hover:bg-ink-50 hover:text-ink-950";

type DropdownProps = Readonly<{
  group: NavigationGroup;
  columns?: 1 | 2;
}>;

function Dropdown({ group, columns = 1 }: DropdownProps) {
  return (
    <details className="group relative">
      <summary className={`${navLinkClasses} flex cursor-pointer list-none items-center gap-1 [&::-webkit-details-marker]:hidden`}>
        {group.label}
        <ChevronDownIcon className="size-4 transition-transform duration-150 group-open:rotate-180" />
      </summary>
      <div
        className={`absolute left-1/2 top-full z-50 mt-3 -translate-x-1/2 rounded-card border border-ink-200 bg-white p-2 shadow-xl ${
          columns === 2 ? "w-[38rem]" : "w-72"
        }`}
      >
        <div className="border-b border-ink-100 px-2 pb-2">
          <Link
            className="flex items-center justify-between rounded-lg px-3 py-2 text-sm font-semibold text-brand-700 hover:bg-brand-50"
            href={group.href}
          >
            View all {group.label.toLowerCase()}
            <span aria-hidden="true">→</span>
          </Link>
        </div>
        <ul
          className={`grid gap-1 pt-2 ${columns === 2 ? "grid-cols-2" : "grid-cols-1"}`}
          role="list"
        >
          {group.items.map((item) => (
            <li key={item.href}>
              <Link
                className="block rounded-lg px-3 py-2.5 hover:bg-ink-50"
                href={item.href}
              >
                <span className="block text-sm font-semibold text-ink-900">
                  {item.label}
                </span>
                {item.description ? (
                  <span className="mt-0.5 block text-xs leading-5 text-ink-500">
                    {item.description}
                  </span>
                ) : null}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </details>
  );
}

export function DesktopNavigation() {
  const [home, ...remainingLinks] = primaryNavigation;

  return (
    <nav aria-label="Primary navigation" className="hidden lg:block">
      <ul className="flex items-center gap-0.5" role="list">
        <li>
          <Link className={navLinkClasses} href={home.href}>
            {home.label}
          </Link>
        </li>
        <li>
          <Dropdown columns={2} group={servicesNavigation} />
        </li>
        <li>
          <Link className={navLinkClasses} href="/#industries">Industries</Link>
        </li>
        {remainingLinks.map((item) => (
          <li key={item.href}>
            <Link className={navLinkClasses} href={item.href}>
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
