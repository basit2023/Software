import type { Project } from "@/types/project";

export const projects: readonly Project[] = [
  {
    slug: "software-company-website-platform",
    status: "published",
    title: "Software Company Website Platform",
    projectType: "Internal project",
    clientName: null,
    clientPublishable: false,
    industry: "Software & IT Services",
    shortDescription:
      "A scalable website foundation for presenting software services, publishing useful content, and creating clear paths to enquiry.",
    overview: [
      "This internal project establishes the website architecture for a professional software company. It combines a reusable design system with structured service content, responsive navigation, lead-generation paths, and statically generated pages.",
      "The platform is intentionally designed to grow in phases. Company facts, contact details, portfolio evidence, testimonials, and measurable outcomes remain configuration- or content-driven so unverified information is never embedded in presentation components.",
    ],
    problem:
      "The website needed to explain a broad service offering without producing duplicate keyword pages, unsupported trust claims, or a collection of one-off layouts that would become difficult to maintain.",
    requirements: [
      "Use Next.js App Router, TypeScript, Tailwind CSS, and Server Components by default.",
      "Support organic-search fundamentals with semantic structure, unique metadata, internal links, and statically generated content.",
      "Provide accessible responsive navigation and reusable UI patterns without unnecessary client-side JavaScript.",
      "Keep business content separate from presentation and prevent invented clients, reviews, statistics, and results.",
      "Create scalable service and portfolio routes that can later use a CMS or database.",
    ],
    solution:
      "The solution uses typed content records, reusable page templates, a token-based visual system, static generation, native disclosure controls, and configuration-backed company information. Route-specific content is rendered from shared models rather than duplicated page implementations.",
    features: [
      {
        title: "Responsive navigation system",
        description:
          "Desktop service and industry menus plus a native mobile disclosure menu with semantic navigation and visible focus states.",
      },
      {
        title: "Reusable design foundation",
        description:
          "Typed buttons, containers, sections, headings, cards, badges, image wrappers, and calls to action share consistent tokens.",
      },
      {
        title: "Structured service architecture",
        description:
          "A service repository drives static routes, metadata, content sections, FAQs, and lead-generation calls to action.",
      },
      {
        title: "Configuration-backed identity",
        description:
          "Company name, description, contact methods, domain, and social profiles stay outside UI components and remain truthful when unavailable.",
      },
      {
        title: "Technical SEO foundation",
        description:
          "Pages support unique metadata, canonical URLs, Open Graph fields, internal links, and appropriate structured data.",
      },
      {
        title: "Evidence-aware portfolio model",
        description:
          "Optional client and result fields prevent confidential or unverified information from appearing by default.",
      },
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "ESLint", "App Router"],
    process: [
      {
        title: "Architecture",
        description:
          "Defined route, content, component, SEO, portfolio, contact, analytics, schema, and deployment boundaries before implementation.",
      },
      {
        title: "Foundation",
        description:
          "Established strict TypeScript, Tailwind tokens, global styles, and reusable Server Component primitives.",
      },
      {
        title: "Navigation and layout",
        description:
          "Built responsive header and footer systems with native disclosure controls and configuration-backed contact data.",
      },
      {
        title: "Content systems",
        description:
          "Added typed homepage, service, and portfolio models with statically generated detail routes.",
      },
      {
        title: "Validation",
        description:
          "Used linting, strict type checking, production builds, and responsive browser checks during implementation phases.",
      },
    ],
    heroImage: {
      src: "/images/portfolio/software-company-platform.svg",
      alt: "Responsive software company website interface with service navigation and project call to action",
      width: 1600,
      height: 1000,
    },
    screenshots: [
      {
        src: "/images/portfolio/software-company-platform.svg",
        alt: "Desktop view of the software company website platform",
        width: 1600,
        height: 1000,
      },
      {
        src: "/images/portfolio/software-company-architecture.svg",
        alt: "Diagram showing typed content flowing through reusable templates into statically generated pages",
        width: 1600,
        height: 1000,
      },
    ],
    challenges: [
      {
        title: "Designing without invented company evidence",
        description:
          "Components needed truthful empty states and optional fields for contacts, testimonials, portfolio results, and client identities.",
      },
      {
        title: "Keeping interactions lightweight",
        description:
          "Navigation and FAQs use native details and summary behavior so core interaction remains accessible without a custom client state layer.",
      },
      {
        title: "Avoiding thin SEO routes",
        description:
          "Service pages are driven by distinct user intent, while overlapping technology-keyword pages remain unpublished until unique content is justified.",
      },
    ],
    results: [],
    relatedServices: [
      { name: "Web Development", href: "/services/web-development" },
      { name: "UI/UX Design", href: "/services/ui-ux-design" },
      { name: "Cloud & DevOps", href: "/services/cloud-devops" },
    ],
    seo: {
      title: "Software Company Website Platform Case Study",
      description:
        "An internal case study covering the architecture, design system, SEO foundation, responsive navigation, and typed content model of a software company website.",
    },
  },
];
