export type HomeService = Readonly<{
  title: string;
  description: string;
  href: string;
}>;

export type HomeTechnology = Readonly<{
  name: string;
  purpose: string;
}>;

export const homeServices: readonly HomeService[] = [
  {
    title: "Web Development",
    description:
      "Responsive websites and web applications built for speed, accessibility, and maintainability.",
    href: "/services/web-development",
  },
  {
    title: "Mobile App Development",
    description:
      "Focused mobile experiences shaped around the product, its users, and their workflows.",
    href: "/services/mobile-app-development",
  },
  {
    title: "Custom Software",
    description:
      "Purpose-built systems for business processes that off-the-shelf tools cannot serve well.",
    href: "/services/custom-software-development",
  },
  {
    title: "SaaS Development",
    description:
      "Scalable product foundations for subscription platforms and evolving digital services.",
    href: "/services/saas-development",
  },
  {
    title: "AI Development",
    description:
      "Practical AI features and automation designed around a defined business use case.",
    href: "/services/ai-development",
  },
  {
    title: "ERP & CRM Development",
    description:
      "Connected systems that organize operational and customer-facing workflows.",
    href: "/services/erp-development",
  },
  {
    title: "UI/UX Design",
    description:
      "Clear product interfaces grounded in user needs, content hierarchy, and accessibility.",
    href: "/services/ui-ux-design",
  },
  {
    title: "Cloud & DevOps",
    description:
      "Delivery and infrastructure practices that support reliable software releases.",
    href: "/services/cloud-devops",
  },
];

export const homeTechnologies: readonly HomeTechnology[] = [
  {
    name: "Next.js",
    purpose: "Server-rendered and statically generated web experiences.",
  },
  {
    name: "React",
    purpose: "Composable interfaces for complex product experiences.",
  },
  {
    name: "TypeScript",
    purpose: "Type-safe application code that is easier to maintain.",
  },
  {
    name: "Tailwind CSS",
    purpose: "Consistent responsive styling backed by a shared design system.",
  },
];

export const whyChooseUs = [
  {
    title: "Clear before complex",
    description:
      "Requirements, assumptions, and delivery stages are clarified before implementation expands.",
  },
  {
    title: "Accessible by default",
    description:
      "Semantic structure, keyboard support, focus states, and readable interfaces are treated as core requirements.",
  },
  {
    title: "Built to be maintained",
    description:
      "Typed code, reusable components, and separated content keep future changes manageable.",
  },
  {
    title: "Evidence over inflated claims",
    description:
      "Client names, results, testimonials, and performance claims are published only when they can be verified.",
  },
] as const;

export const portfolioPlaceholders = [
  { title: "Featured project 01", category: "Project details awaiting approval" },
  { title: "Featured project 02", category: "Project details awaiting approval" },
  { title: "Featured project 03", category: "Project details awaiting approval" },
] as const;

export const industries = [
  { name: "Healthcare" },
  { name: "Fintech" },
  { name: "Ecommerce" },
  { name: "Education" },
  { name: "Real Estate" },
  { name: "Logistics" },
] as const;

export const developmentProcess = [
  { title: "Discovery", description: "Clarify goals, users, constraints, and success criteria." },
  { title: "Planning", description: "Define scope, architecture, priorities, and delivery stages." },
  { title: "UI/UX", description: "Shape flows and interfaces before expensive implementation." },
  { title: "Development", description: "Build in reviewable increments with maintainable code." },
  { title: "Testing", description: "Validate functionality, accessibility, and responsive behavior." },
  { title: "Deployment", description: "Prepare production configuration and controlled release." },
  { title: "Support", description: "Plan maintenance and future improvements around agreed needs." },
] as const;

export type Testimonial = Readonly<{
  quote: string;
  name: string;
  role: string;
  company: string;
}>;

export const testimonials: readonly Testimonial[] = [];

export const frequentlyAskedQuestions = [
  {
    question: "What information is useful before starting a software project?",
    answer:
      "A clear business goal, intended users, essential workflows, known constraints, and any existing technical context provide a strong starting point. Unresolved details can be handled during discovery.",
  },
  {
    question: "How is project scope and timeline estimated?",
    answer:
      "Estimates should follow discovery and scope definition. Features, integrations, design maturity, technical risk, testing needs, and review cycles all affect a responsible delivery plan.",
  },
  {
    question: "Can an existing product or codebase be improved?",
    answer:
      "An existing product should first be reviewed for architecture, code quality, security, performance, and business priorities. That assessment determines whether focused improvements or a larger modernization effort is appropriate.",
  },
  {
    question: "How are technology choices made?",
    answer:
      "Technology should be selected around product requirements, team capability, maintainability, integration needs, hosting constraints, and expected growth—not trends alone.",
  },
  {
    question: "What happens after launch?",
    answer:
      "Monitoring, maintenance, security updates, issue resolution, and planned enhancements should be defined as part of the delivery and support agreement.",
  },
  {
    question: "Who owns the source code and project assets?",
    answer:
      "Ownership, licensing, third-party dependencies, credentials, and handover responsibilities should be stated clearly in the project agreement before work begins.",
  },
] as const;
