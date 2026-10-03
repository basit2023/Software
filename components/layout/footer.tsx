import Link from "next/link";
import type { ReactNode } from "react";
import { Container } from "@/components/ui";
import { companyConfig } from "@/config/company";
import {
  footerCompanyLinks,
  footerLegalLinks,
  footerServices,
} from "@/data/footer";
import type { NavigationLink } from "@/data/navigation";
import type { ConversionEvent } from "@/types/analytics";
import { Logo } from "@/components/navigation/logo";
import {
  FacebookIcon,
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
} from "./footer-icons";

const linkClasses =
  "rounded-sm text-sm text-ink-300 transition-colors hover:text-white";

type LinkListProps = Readonly<{
  items: readonly NavigationLink[];
}>;

function LinkList({ items }: LinkListProps) {
  return (
    <ul className="space-y-2.5" role="list">
      {items.map((item) => (
        <li key={item.href}>
          <Link className={linkClasses} href={item.href}>
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

type ContactItemProps = Readonly<{
  label: string;
  value: string | null;
  href: string | null;
  external?: boolean;
  conversionEvent?: ConversionEvent;
}>;

function ContactItem({ label, value, href, external = false, conversionEvent }: ContactItemProps) {
  const displayValue = value ?? "Not configured";
  const resolvedHref = href ?? "/contact";

  return (
    <li>
      <span className="block text-xs font-semibold uppercase tracking-[0.12em] text-ink-500">
        {label}
      </span>
      {resolvedHref.startsWith("/") ? (
        <Link
          aria-label={value ? undefined : `${label} not configured; open contact page`}
          className={`${linkClasses} mt-1 inline-block`}
          data-conversion-event={value ? conversionEvent : undefined}
          href={resolvedHref}
        >
          {displayValue}
        </Link>
      ) : (
        <a
          className={`${linkClasses} mt-1 inline-block break-words`}
          data-conversion-event={conversionEvent}
          href={resolvedHref}
          rel={external ? "noopener noreferrer" : undefined}
          target={external ? "_blank" : undefined}
        >
          {displayValue}
        </a>
      )}
    </li>
  );
}

type SocialItem = Readonly<{
  label: string;
  href: string | null;
  icon: ReactNode;
}>;

function SocialLink({ label, href, icon }: SocialItem) {
  if (!href) {
    return (
      <span
        aria-label={`${label} profile not configured`}
        className="grid size-10 cursor-not-allowed place-items-center rounded-lg border border-ink-800 text-ink-600"
        role="img"
        title={`${label} profile not configured`}
      >
        {icon}
      </span>
    );
  }

  return (
    <a
      aria-label={label}
      className="grid size-10 place-items-center rounded-lg border border-ink-700 text-ink-300 transition-colors hover:border-ink-500 hover:bg-ink-900 hover:text-white"
      href={href}
      rel="noopener noreferrer"
      target="_blank"
    >
      {icon}
    </a>
  );
}

export function Footer() {
  const { contact, social } = companyConfig;
  const socialItems: readonly SocialItem[] = [
    {
      label: "LinkedIn",
      href: social.linkedIn,
      icon: <LinkedInIcon className="size-5" />,
    },
    {
      label: "Facebook",
      href: social.facebook,
      icon: <FacebookIcon className="size-5" />,
    },
    {
      label: "Instagram",
      href: social.instagram,
      icon: <InstagramIcon className="size-5" />,
    },
    {
      label: "GitHub",
      href: social.github,
      icon: <GitHubIcon className="size-5" />,
    },
  ];

  return (
    <footer className="bg-ink-950 text-white">
      <Container>
        <div className="grid gap-10 py-14 sm:grid-cols-2 sm:py-16 lg:grid-cols-12 lg:gap-8 lg:py-20">
          <div className="sm:col-span-2 lg:col-span-4 lg:pr-12">
            <Logo tone="dark" />
            <p className="mt-5 max-w-sm text-sm leading-6 text-ink-300">
              {companyConfig.description ??
                "Approved company description has not been configured yet."}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {socialItems.map((item) => (
                <SocialLink key={item.label} {...item} />
              ))}
            </div>
          </div>

          <nav aria-labelledby="footer-services" className="lg:col-span-3">
            <h2 id="footer-services" className="mb-5 text-sm font-semibold text-white">
              Services
            </h2>
            <LinkList items={footerServices} />
          </nav>

          <nav aria-labelledby="footer-company" className="lg:col-span-2">
            <h2 id="footer-company" className="mb-5 text-sm font-semibold text-white">
              Company
            </h2>
            <LinkList items={footerCompanyLinks} />
          </nav>

          <div className="lg:col-span-3">
            <h2 className="mb-5 text-sm font-semibold text-white">Contact</h2>
            <address className="not-italic">
              <ul className="space-y-4" role="list">
                <ContactItem
                  conversionEvent="email_click"
                  href={contact.email ? `mailto:${contact.email}` : null}
                  label="Email"
                  value={contact.email}
                />
                <ContactItem
                  conversionEvent="phone_click"
                  href={contact.phoneHref ? `tel:${contact.phoneHref}` : null}
                  label="Phone"
                  value={contact.phoneDisplay}
                />
                <ContactItem
                  conversionEvent="whatsapp_click"
                  external
                  href={contact.whatsappHref}
                  label="WhatsApp"
                  value={contact.whatsappHref ? "Open WhatsApp" : null}
                />
                <ContactItem
                  external
                  href={contact.mapsHref}
                  label="Location"
                  value={contact.location}
                />
              </ul>
            </address>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-ink-800 py-6 text-sm text-ink-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {companyConfig.name}. All rights reserved.
          </p>
          {footerLegalLinks.length > 0 ? (
            <nav aria-label="Legal navigation">
              <ul className="flex flex-wrap gap-x-5 gap-y-2" role="list">
                {footerLegalLinks.map((item) => (
                  <li key={item.href}>
                    <Link className={linkClasses} href={item.href}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ) : null}
        </div>
      </Container>
    </footer>
  );
}
