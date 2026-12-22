export type NavigationLink = Readonly<{
  label: string;
  href: string;
  description?: string;
}>;

export type NavigationGroup = Readonly<{
  label: string;
  href: string;
  items: readonly NavigationLink[];
}>;

export const servicesNavigation: NavigationGroup = {
  label: "Services",
  href: "/services",
  items: [
    {
      label: "Web Development",
      href: "/services/web-development",
      description: "Fast, accessible websites and web applications.",
    },
    {
      label: "Mobile App Development",
      href: "/services/mobile-app-development",
      description: "Purpose-built mobile experiences.",
    },
    {
      label: "Custom Software",
      href: "/services/custom-software-development",
      description: "Software designed around complex workflows.",
    },
    {
      label: "SaaS Development",
      href: "/services/saas-development",
      description: "Scalable subscription software platforms.",
    },
    {
      label: "AI Development",
      href: "/services/ai-development",
      description: "Practical AI-enabled products and automation.",
    },
    {
      label: "ERP Development",
      href: "/services/erp-development",
      description: "Connected operational business systems.",
    },
    {
      label: "CRM Development",
      href: "/services/crm-development",
      description: "Customer and sales workflow solutions.",
    },
    {
      label: "API Development",
      href: "/services/api-development",
      description: "Reliable integrations and backend services.",
    },
    {
      label: "UI/UX Design",
      href: "/services/ui-ux-design",
      description: "Clear, usable digital product experiences.",
    },
    {
      label: "Cloud & DevOps",
      href: "/services/cloud-devops",
      description: "Infrastructure, delivery, and reliability.",
    },
  ],
} as const;

export const primaryNavigation = [
  { label: "Home", href: "/" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Hire Developers", href: "/hire-developers" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
] as const satisfies readonly NavigationLink[];
