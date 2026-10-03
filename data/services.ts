import type { ServicePageData } from "@/types/service";

export const services: readonly ServicePageData[] = [
  {
    slug: "web-development",
    name: "Web Development",
    eyebrow: "Web products and platforms",
    summary:
      "Accessible, responsive web experiences designed around user tasks, content, performance, and long-term maintenance.",
    seoDescription:
      "Professional web development for responsive websites and web applications, with accessibility, performance, and maintainability built in.",
    problem: {
      title: "A website can look polished and still fail its users",
      description:
        "Slow rendering, unclear navigation, fragile content structures, and inaccessible interactions make websites harder to use and harder to grow.",
    },
    solution: {
      title: "Treat the website as a product, not a collection of pages",
      description:
        "The solution begins with user journeys and content structure, then connects responsive interface work to a maintainable technical foundation.",
    },
    included: ["Information architecture", "Responsive interface development", "CMS or structured-content integration", "Performance and accessibility review"],
    features: ["Semantic page structure", "Reusable component system", "Search-friendly rendering", "Production deployment preparation"],
    technologies: ["Next.js where server rendering is valuable", "React for composable interfaces", "TypeScript for maintainable application code"],
    faqs: [
      { question: "Is web development suitable for both marketing sites and applications?", answer: "Yes, but the architecture, content model, authentication needs, and delivery plan should reflect the product type rather than forcing both into one template." },
      { question: "When should a CMS be included?", answer: "A CMS is useful when non-developers need regular control over structured content. It should be chosen after editorial roles, workflow, and content relationships are understood." },
    ],
  },
  {
    slug: "mobile-app-development",
    name: "Mobile App Development",
    eyebrow: "Mobile product delivery",
    summary:
      "Mobile applications planned around platform expectations, real user workflows, API reliability, and release requirements.",
    seoDescription:
      "Mobile app development architecture for iOS and Android products, including product planning, interface design, API integration, testing, and release preparation.",
    problem: {
      title: "Mobile products must succeed under tighter constraints",
      description:
        "Small screens, inconsistent connectivity, device permissions, platform conventions, and store review requirements expose weak product decisions quickly.",
    },
    solution: {
      title: "Design the workflow for mobile before selecting implementation tools",
      description:
        "A responsible mobile plan establishes platform scope, offline behavior, integrations, privacy needs, and release ownership before development begins.",
    },
    included: ["Product and platform discovery", "Mobile UI/UX flows", "Backend and API integration", "Release readiness and testing"],
    features: ["Responsive touch interactions", "Permission-aware workflows", "Connectivity and error states", "Store submission preparation"],
    technologies: ["Platform approach selected after discovery", "Secure API integration", "Automated build and release workflow"],
    faqs: [
      { question: "Should a mobile app target one platform or both?", answer: "The decision depends on the intended audience, required device capabilities, budget, release sequence, and the cost of maintaining each platform." },
      { question: "Does every product need a mobile app?", answer: "No. A responsive web product may be more appropriate when discoverability, broad access, and lower installation friction matter more than device-specific capabilities." },
    ],
  },
  {
    slug: "custom-software-development",
    name: "Custom Software Development",
    eyebrow: "Software built around operations",
    summary:
      "Purpose-built software for workflows, integrations, and operational needs that standard products cannot address cleanly.",
    seoDescription:
      "Custom software development architecture for unique business workflows, integrations, permissions, automation, and maintainable long-term delivery.",
    problem: {
      title: "Generic tools often force teams into inefficient workarounds",
      description:
        "Disconnected systems, duplicate entry, manual handoffs, and inflexible permissions increase operational friction and make reliable reporting difficult.",
    },
    solution: {
      title: "Model the real workflow before writing software",
      description:
        "Custom systems should reflect validated roles, business rules, data relationships, integration boundaries, and measurable operational priorities.",
    },
    included: ["Workflow and requirements analysis", "System architecture", "Role and permission design", "Integration and migration planning"],
    features: ["Business-rule automation", "Structured permissions", "Operational reporting", "Maintainable modular architecture"],
    technologies: ["Typed application architecture", "API-first integration boundaries", "Database design based on domain relationships"],
    faqs: [
      { question: "When is custom software justified?", answer: "It is most useful when a differentiated workflow, integration requirement, or operational constraint creates enough value to outweigh the cost of building and maintaining a dedicated system." },
      { question: "Can custom software integrate with existing systems?", answer: "Often, provided those systems expose reliable APIs, data exports, or other supported integration methods. Integration limits should be validated during discovery." },
    ],
  },
  {
    slug: "saas-development",
    name: "SaaS Development",
    eyebrow: "Subscription product foundations",
    summary:
      "SaaS architecture for multi-user products that need clear tenancy, permissions, billing boundaries, and a maintainable path to growth.",
    seoDescription:
      "SaaS development architecture covering product discovery, multi-tenant data design, subscriptions, permissions, onboarding, and scalable delivery.",
    problem: {
      title: "A SaaS product is more than a feature set",
      description:
        "Account structure, tenancy, subscriptions, onboarding, permissions, support, and product analytics affect the architecture from the beginning.",
    },
    solution: {
      title: "Design the product model and operating model together",
      description:
        "The foundation should connect customer lifecycle decisions to secure data boundaries, product workflows, billing events, and release planning.",
    },
    included: ["Product and tenancy modeling", "Subscription workflow planning", "Account and permission architecture", "MVP delivery planning"],
    features: ["Tenant-aware data boundaries", "Role-based access", "Onboarding flows", "Subscription lifecycle integration"],
    technologies: ["Server-rendered product interfaces", "Typed service boundaries", "Managed infrastructure selected to product needs"],
    faqs: [
      { question: "What belongs in a SaaS MVP?", answer: "The smallest release should validate the core user outcome and operating model. Secondary roles, advanced reporting, and automation should be prioritized only when they support that validation." },
      { question: "When should billing be integrated?", answer: "Billing should be designed early because plans, trials, entitlements, cancellation, taxes, and failed payments affect both product behavior and customer operations." },
    ],
  },
  {
    slug: "ai-development",
    name: "AI Development",
    eyebrow: "Applied AI and automation",
    summary:
      "AI features designed around a defined decision, workflow, or customer outcome—with evaluation and operational safeguards considered from the start.",
    seoDescription:
      "Applied AI development architecture for product features, workflow automation, retrieval, evaluation, data controls, and responsible production integration.",
    problem: {
      title: "An AI demo is not automatically a reliable product feature",
      description:
        "Undefined success criteria, poor source data, unpredictable outputs, privacy risks, and missing review paths can make an impressive prototype unsafe in production.",
    },
    solution: {
      title: "Start with the decision or workflow, then evaluate the model",
      description:
        "A useful AI feature needs a defined task, acceptable error boundaries, representative evaluation data, human review rules, and ongoing observability.",
    },
    included: ["Use-case and risk definition", "Prototype and evaluation design", "Data and retrieval planning", "Production integration architecture"],
    features: ["Evaluation criteria", "Human review paths", "Source-aware responses", "Usage and failure monitoring"],
    technologies: ["Model provider selected by task", "Retrieval and data pipelines", "Evaluation and observability tooling"],
    faqs: [
      { question: "How should an AI use case be selected?", answer: "Start with a costly or high-friction task where inputs, expected outputs, acceptable errors, and review ownership can be defined clearly." },
      { question: "Can sensitive business data be used safely?", answer: "That depends on the provider, contract, retention policy, access controls, hosting model, and data classification. These constraints must be reviewed before data is transmitted." },
    ],
  },
  {
    slug: "erp-development",
    name: "ERP Development",
    eyebrow: "Connected operational systems",
    summary:
      "ERP systems structured around cross-functional workflows, shared records, permissions, approvals, and operational reporting.",
    seoDescription:
      "ERP development architecture for connected operations, shared business data, approvals, permissions, integrations, migration, and reporting.",
    problem: {
      title: "Operational data loses value when every team maintains a separate version",
      description:
        "Fragmented records and manual reconciliation slow decisions, introduce errors, and make accountability across departments difficult.",
    },
    solution: {
      title: "Create one governed workflow around shared business records",
      description:
        "ERP planning should define ownership, approvals, permissions, integration boundaries, and migration rules before modules are implemented.",
    },
    included: ["Process and module mapping", "Master-data design", "Approval and permission workflows", "Migration and integration planning"],
    features: ["Shared operational records", "Approval controls", "Audit-friendly activity history", "Cross-functional reporting"],
    technologies: ["Role-aware application architecture", "Relational data modeling", "API and import/export integration"],
    faqs: [
      { question: "Should an ERP be built or configured from an existing platform?", answer: "The answer depends on process differentiation, integration needs, licensing, implementation cost, customization limits, and long-term ownership." },
      { question: "Why is data migration planned early?", answer: "Source quality, duplicate records, ownership rules, historical requirements, and reconciliation effort can materially affect both scope and launch risk." },
    ],
  },
  {
    slug: "crm-development",
    name: "CRM Development",
    eyebrow: "Customer workflow systems",
    summary:
      "CRM solutions organized around the customer lifecycle, team responsibilities, communication history, and reporting needs.",
    seoDescription:
      "CRM development architecture for lead management, customer records, sales workflows, permissions, integrations, automation, and reporting.",
    problem: {
      title: "Customer context disappears across disconnected tools",
      description:
        "Scattered conversations, inconsistent pipeline stages, manual reminders, and unclear ownership make follow-up unreliable and reporting incomplete.",
    },
    solution: {
      title: "Model the customer lifecycle and team handoffs explicitly",
      description:
        "A CRM should connect records, stages, tasks, communication events, permissions, and reporting to the way teams actually manage relationships.",
    },
    included: ["Customer lifecycle mapping", "Pipeline and activity design", "Automation and notification rules", "Communication integration planning"],
    features: ["Unified customer records", "Configurable pipeline stages", "Task and follow-up controls", "Permission-aware reporting"],
    technologies: ["Structured customer data model", "Event and notification workflows", "Supported email and API integrations"],
    faqs: [
      { question: "When is a custom CRM appropriate?", answer: "It is worth considering when a standard CRM cannot support a differentiated sales or service workflow without extensive workarounds and fragmented add-ons." },
      { question: "Can historical customer data be imported?", answer: "Usually, but source formats, duplicates, consent requirements, field mapping, and validation rules must be assessed before migration." },
    ],
  },
  {
    slug: "api-development",
    name: "API Development",
    eyebrow: "Reliable system integration",
    summary:
      "APIs designed with clear contracts, authorization, failure behavior, documentation, and operational visibility.",
    seoDescription:
      "API development architecture for secure integrations, service boundaries, authentication, versioning, documentation, testing, and observability.",
    problem: {
      title: "An undocumented integration becomes a hidden dependency",
      description:
        "Inconsistent payloads, weak authorization, unclear errors, and unplanned breaking changes make connected products fragile and expensive to maintain.",
    },
    solution: {
      title: "Define the contract and operating behavior before endpoints multiply",
      description:
        "Reliable APIs need explicit resources, validation, authorization, errors, rate boundaries, version policy, documentation, and monitoring.",
    },
    included: ["API contract design", "Authentication and authorization planning", "Integration implementation", "Documentation and test strategy"],
    features: ["Predictable validation", "Consistent error responses", "Version-aware contracts", "Operational logs and monitoring"],
    technologies: ["HTTP and event-driven interfaces", "Typed schemas and validation", "Secure identity and access controls"],
    faqs: [
      { question: "Should an API use REST, GraphQL, or events?", answer: "The choice depends on consumers, query patterns, consistency needs, operational complexity, and whether communication is request-driven or asynchronous." },
      { question: "How are breaking changes handled?", answer: "Contracts should have a documented compatibility policy, deprecation path, consumer communication plan, and tests that protect expected behavior." },
    ],
  },
  {
    slug: "ui-ux-design",
    name: "UI/UX Design",
    eyebrow: "Usable product experiences",
    summary:
      "Product design that turns requirements into understandable flows, accessible interfaces, and reusable interaction patterns.",
    seoDescription:
      "UI/UX design architecture for product discovery, user flows, wireframes, responsive interfaces, accessibility, prototypes, and design systems.",
    problem: {
      title: "Interface polish cannot repair an unclear product flow",
      description:
        "When priorities, states, terminology, and user decisions are unresolved, visual styling only makes confusion more expensive to change.",
    },
    solution: {
      title: "Resolve structure and interaction before refining the surface",
      description:
        "A useful design process moves from goals and flows to wireframes, content hierarchy, interaction states, reusable components, and visual detail.",
    },
    included: ["User-flow definition", "Wireframes and information hierarchy", "Responsive interface design", "Design-system foundations"],
    features: ["Clear interaction states", "Accessible color and focus behavior", "Reusable patterns", "Developer-ready specifications"],
    technologies: ["Design and prototyping tools selected by workflow", "Token-based design systems", "Accessible component specifications"],
    faqs: [
      { question: "What is the difference between UX and UI design?", answer: "UX addresses structure, tasks, decisions, and usability. UI addresses the visual and interactive expression of that experience. Strong product work connects both." },
      { question: "When should a design system be created?", answer: "Reusable foundations become valuable when a product has repeated patterns, multiple screens, ongoing delivery, or more than one designer or developer contributing." },
    ],
  },
  {
    slug: "cloud-devops",
    name: "Cloud & DevOps",
    eyebrow: "Reliable delivery foundations",
    summary:
      "Cloud and delivery architecture organized around repeatable releases, secure configuration, observability, and operational ownership.",
    seoDescription:
      "Cloud and DevOps architecture for deployment automation, environment management, security, observability, resilience, and production operations.",
    problem: {
      title: "Manual deployment makes every release a unique risk",
      description:
        "Inconsistent environments, shared secrets, missing monitoring, and undocumented recovery steps make software delivery slow and failures harder to diagnose.",
    },
    solution: {
      title: "Make delivery repeatable and production behavior visible",
      description:
        "The foundation should define environments, automated checks, deployment flow, secrets, logs, alerts, backups, and recovery ownership.",
    },
    included: ["Environment and deployment design", "Continuous delivery setup", "Configuration and secrets planning", "Monitoring and recovery planning"],
    features: ["Repeatable deployments", "Separated environments", "Centralized operational visibility", "Documented rollback and recovery"],
    technologies: ["Cloud provider selected by workload", "Automated build and deployment pipelines", "Logging, metrics, and alerting tools"],
    faqs: [
      { question: "Does DevOps require a specific cloud provider?", answer: "No. Provider choice should follow workload needs, team familiarity, compliance, managed-service availability, portability requirements, and cost." },
      { question: "What should be monitored in production?", answer: "At minimum, availability, errors, latency, resource pressure, critical business flows, deployment changes, and backup or recovery health should have clear ownership." },
    ],
  },
];

export function getServiceBySlug(slug: string): ServicePageData | undefined {
  return services.find((service) => service.slug === slug);
}
