import { getServiceBySlug } from "@/data/services";
import type { CompleteServicePageData } from "@/types/service";

const service = getServiceBySlug("web-development");

if (!service) {
  throw new Error("The web development service configuration is missing.");
}

export const webDevelopmentPage: CompleteServicePageData = {
  service,
  h1: "Web development for fast, accessible, and maintainable digital products",
  metaTitle: "Web Development Services",
  canonicalPath: "/services/web-development",
  introduction: [
    "A business website or web application has to do more than look current. It must help the right users understand an offer, complete important tasks, and trust the experience across devices.",
    "A responsible web-development engagement connects content, user journeys, interface design, technical architecture, accessibility, performance, and future maintenance. The scope should reflect the product and its users rather than forcing every project into the same template.",
  ],
  problems: [
    {
      title: "Slow or unstable experiences",
      description:
        "Large assets, unnecessary client-side code, and poor loading behavior can make important content difficult to reach, especially on mobile connections.",
    },
    {
      title: "Confusing navigation and content",
      description:
        "Visitors struggle when page hierarchy, calls to action, terminology, and user journeys do not match the decisions they are trying to make.",
    },
    {
      title: "Inaccessible interactions",
      description:
        "Missing semantics, weak focus states, low contrast, and keyboard barriers prevent people from using the website reliably.",
    },
    {
      title: "A codebase that resists change",
      description:
        "Duplicated layouts, embedded content, and unclear component boundaries increase the cost and risk of every future update.",
    },
  ],
  builds: [
    {
      title: "Corporate and service websites",
      description:
        "Structured websites that explain an organization, its services, expertise, and routes to contact without relying on inflated claims.",
    },
    {
      title: "Web applications",
      description:
        "Task-focused interfaces for authenticated workflows, dashboards, portals, and operational tools.",
    },
    {
      title: "SaaS product interfaces",
      description:
        "Foundations for onboarding, accounts, product workflows, subscriptions, and ongoing feature delivery.",
    },
    {
      title: "Content-driven platforms",
      description:
        "Maintainable publishing experiences for articles, resources, case studies, services, and structured marketing content.",
    },
    {
      title: "Customer and partner portals",
      description:
        "Secure access to documents, requests, account information, workflows, and relevant status updates.",
    },
    {
      title: "Existing-site modernization",
      description:
        "Focused work on architecture, accessibility, performance, responsive behavior, or maintainability after an initial technical review.",
    },
  ],
  included: [
    {
      title: "Discovery and requirements",
      description:
        "Clarify audiences, business goals, content responsibilities, essential journeys, integrations, constraints, and success criteria.",
    },
    {
      title: "Information architecture",
      description:
        "Organize routes and content relationships so users and search engines can understand the site without duplicate or doorway pages.",
    },
    {
      title: "Responsive UI implementation",
      description:
        "Build consistent components and layouts that adapt to small screens, large screens, keyboard input, and reduced-motion preferences.",
    },
    {
      title: "Content or CMS integration",
      description:
        "Separate content from presentation and connect an appropriate publishing workflow when editorial control is required.",
    },
    {
      title: "Quality and accessibility review",
      description:
        "Validate semantics, focus behavior, responsive layouts, key journeys, failure states, metadata, and production builds.",
    },
    {
      title: "Deployment preparation",
      description:
        "Configure environments, redirects, secure variables, monitoring expectations, and a controlled path to production.",
    },
  ],
  technologies: [
    {
      title: "Next.js",
      description:
        "Useful for server-rendered and statically generated experiences where performance, structured routing, and search visibility matter.",
    },
    {
      title: "React",
      description:
        "Supports composable interfaces and reusable interaction patterns for content sites and product experiences.",
    },
    {
      title: "TypeScript",
      description:
        "Adds type safety to component contracts, content models, integrations, and application behavior as a codebase grows.",
    },
    {
      title: "Tailwind CSS",
      description:
        "Provides a token-driven approach to responsive layout, spacing, color, and component consistency without a heavy UI runtime.",
    },
    {
      title: "Content systems and APIs",
      description:
        "Selected according to editorial workflow, data ownership, integration requirements, security, and maintenance expectations.",
    },
    {
      title: "Hosting and delivery",
      description:
        "Chosen after rendering needs, traffic patterns, operational ownership, compliance, and deployment workflow are understood.",
    },
  ],
  businessReasons: [
    {
      title: "Make the offer easier to understand",
      description:
        "Clear structure and content help prospective customers find the relevant service, evidence, and next step without unnecessary friction.",
    },
    {
      title: "Support qualified enquiries",
      description:
        "Purposeful calls to action and service-specific journeys can help visitors reach the right contact path with better context.",
    },
    {
      title: "Create an owned digital foundation",
      description:
        "A maintainable website gives the business a dependable place for its content, services, portfolio, and future organic-search work.",
    },
    {
      title: "Reduce future delivery friction",
      description:
        "Reusable components and structured content make new pages and product changes safer than repeated one-off implementation.",
    },
  ],
  portfolio: [],
  faqs: [
    {
      question: "What should be prepared before requesting a web-development estimate?",
      answer:
        "Share the business goal, intended users, required pages or workflows, existing brand or content material, integrations, constraints, and any fixed launch dependency. Unknown details can be resolved during discovery.",
    },
    {
      question: "How long does a web-development project take?",
      answer:
        "A responsible timeline depends on scope, content readiness, design maturity, integrations, technical risk, feedback cycles, testing needs, and deployment requirements. It should be estimated after discovery rather than promised from a page count alone.",
    },
    {
      question: "Can an existing website be improved instead of rebuilt?",
      answer:
        "Yes, when the current architecture can support the required changes safely. A review of code quality, content structure, accessibility, performance, integrations, and hosting helps determine whether focused improvement or rebuilding is more appropriate.",
    },
    {
      question: "Will the website be manageable by non-developers?",
      answer:
        "It can be, when the project includes a content model and editing workflow suited to the team. A CMS should be selected around roles, approvals, preview needs, structured fields, and publishing frequency.",
    },
    {
      question: "How are accessibility and SEO handled?",
      answer:
        "They begin with semantic structure, readable content, keyboard support, responsive behavior, metadata, internal links, crawlable rendering, and performance. Neither should be treated as a plugin added after the site is complete.",
    },
    {
      question: "What happens after the website is launched?",
      answer:
        "Production ownership should cover monitoring, backups where applicable, dependency and security updates, content responsibilities, issue response, analytics review, and an agreed process for future improvements.",
    },
  ],
};
