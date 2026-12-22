import type { NavigationLink } from "./navigation";

export const footerServices = [
  { label: "Web Development", href: "/services/web-development" },
  {
    label: "Mobile App Development",
    href: "/services/mobile-app-development",
  },
  {
    label: "Custom Software",
    href: "/services/custom-software-development",
  },
  { label: "SaaS Development", href: "/services/saas-development" },
  { label: "AI Development", href: "/services/ai-development" },
  { label: "ERP / CRM", href: "/services/erp-development" },
  { label: "Cloud & DevOps", href: "/services/cloud-devops" },
] as const satisfies readonly NavigationLink[];

export const footerCompanyLinks = [
  { label: "About", href: "/about" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Hire Developers", href: "/hire-developers" },
  { label: "Process", href: "/process" },
  { label: "Careers", href: "/careers" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
] as const satisfies readonly NavigationLink[];

// Add links only after approved legal pages exist.
export const footerLegalLinks: readonly NavigationLink[] = [];
