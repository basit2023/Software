import Link from "next/link";
import { Button } from "@/components/ui";
import type { NavigationGroup } from "@/data/navigation";
import { primaryNavigation, servicesNavigation } from "@/data/navigation";
import { ChevronDownIcon, CloseIcon, MenuIcon } from "./navigation-icons";

type MobileGroupProps = Readonly<{
  group: NavigationGroup;
}>;

function MobileGroup({ group }: MobileGroupProps) {
  return (
    <details className="group/submenu border-b border-ink-100">
      <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between rounded-md px-2 py-3 text-base font-semibold text-ink-900 hover:bg-ink-50 [&::-webkit-details-marker]:hidden">
        {group.label}
        <ChevronDownIcon className="size-5 text-ink-500 transition-transform duration-150 group-open/submenu:rotate-180" />
      </summary>
      <ul className="mb-3 ml-3 border-l border-ink-200 pl-3" role="list">
        <li>
          <Link
            className="block rounded-md px-3 py-2.5 text-sm font-semibold text-brand-700 hover:bg-brand-50"
            href={group.href}
          >
            View all {group.label.toLowerCase()}
          </Link>
        </li>
        {group.items.map((item) => (
          <li key={item.href}>
            <Link
              className="block rounded-md px-3 py-2.5 text-sm font-medium text-ink-700 hover:bg-ink-50 hover:text-ink-950"
              href={item.href}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </details>
  );
}

export function MobileNavigation() {
  const [home, ...remainingLinks] = primaryNavigation;

  return (
    <details className="group/mobile lg:hidden">
      <summary className="grid size-11 cursor-pointer list-none place-items-center rounded-lg border border-ink-200 bg-white text-ink-800 hover:bg-ink-50 [&::-webkit-details-marker]:hidden">
        <span className="sr-only">Toggle navigation menu</span>
        <MenuIcon className="size-6 group-open/mobile:hidden" />
        <CloseIcon className="hidden size-6 group-open/mobile:block" />
      </summary>
      <div className="absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-b border-ink-200 bg-white shadow-xl">
        <nav
          aria-label="Mobile navigation"
          className="mx-auto max-w-7xl px-4 py-4 sm:px-6"
        >
          <ul role="list">
            <li className="border-b border-ink-100">
              <Link
                className="block min-h-12 rounded-md px-2 py-3 text-base font-semibold text-ink-900 hover:bg-ink-50"
                href={home.href}
              >
                {home.label}
              </Link>
            </li>
            <li>
              <MobileGroup group={servicesNavigation} />
            </li>
            <li className="border-b border-ink-100">
              <Link
                className="block min-h-12 rounded-md px-2 py-3 text-base font-semibold text-ink-900 hover:bg-ink-50"
                href="/#industries"
              >
                Industries
              </Link>
            </li>
            {remainingLinks.map((item) => (
              <li className="border-b border-ink-100" key={item.href}>
                <Link
                  className="block min-h-12 rounded-md px-2 py-3 text-base font-semibold text-ink-900 hover:bg-ink-50"
                  href={item.href}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Button className="mt-5 w-full" conversionEvent="start_project_click" href="/quote" size="lg">
            Start Your Project
          </Button>
        </nav>
      </div>
    </details>
  );
}
