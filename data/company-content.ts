import type {
  ContentCard,
  OpenPosition,
  ProcessStep,
  TeamMember,
  TechnologyCategory,
} from "@/types/company-content";

export const developmentPhilosophy = [
  {
    title: "Understand the decision first",
    description:
      "Business goals, users, constraints, and unknowns should be visible before a technical solution is selected.",
  },
  {
    title: "Keep the system understandable",
    description:
      "Clear boundaries, typed code, reusable components, and useful documentation reduce avoidable maintenance friction.",
  },
  {
    title: "Design for real use",
    description:
      "Accessibility, content hierarchy, responsive behavior, and failure states belong in product decisions from the beginning.",
  },
  {
    title: "Validate before claiming",
    description:
      "Performance, outcomes, and project results should be measured and supported before they are published.",
  },
] as const satisfies readonly ContentCard[];

export const processSteps = [
  {
    title: "Discovery",
    description:
      "Clarify the business goal, intended users, constraints, stakeholders, and the decisions the product needs to support.",
    deliverable: "Shared problem statement and discovery notes",
  },
  {
    title: "Requirements",
    description:
      "Translate the discovery context into essential workflows, functional needs, quality requirements, and acceptance criteria.",
    deliverable: "Prioritized and reviewable requirements",
  },
  {
    title: "Planning",
    description:
      "Define scope, technical approach, dependencies, delivery stages, responsibilities, risks, and review points.",
    deliverable: "Delivery plan with assumptions and milestones",
  },
  {
    title: "Design",
    description:
      "Shape information architecture, user flows, interface states, responsive behavior, and accessible interaction patterns.",
    deliverable: "Validated flows and implementation-ready designs",
  },
  {
    title: "Development",
    description:
      "Build the agreed scope in manageable increments, keeping implementation decisions visible and changes reviewable.",
    deliverable: "Working increments of the product",
  },
  {
    title: "Testing",
    description:
      "Check expected behavior, edge cases, accessibility, responsive layouts, integration points, and release-critical quality.",
    deliverable: "Test evidence and resolved release blockers",
  },
  {
    title: "Deployment",
    description:
      "Prepare production configuration, data and credential handling, monitoring, rollback considerations, and release ownership.",
    deliverable: "Controlled production release and handover",
  },
  {
    title: "Maintenance",
    description:
      "Agree how incidents, security updates, dependency changes, monitoring, and future improvements will be handled.",
    deliverable: "Documented support and maintenance plan",
  },
] as const satisfies readonly ProcessStep[];

export const technologyCategories = [
  {
    category: "Frontend",
    description: "Verified in this website foundation.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  },
  {
    category: "Backend",
    description: "No additional backend technology has been confirmed for publication.",
    technologies: [],
  },
  {
    category: "Mobile",
    description: "No mobile technology has been confirmed for publication.",
    technologies: [],
  },
  {
    category: "Database",
    description: "No database technology has been confirmed for publication.",
    technologies: [],
  },
  {
    category: "Cloud",
    description: "No cloud platform has been confirmed for publication.",
    technologies: [],
  },
  {
    category: "DevOps",
    description: "No DevOps platform has been confirmed for publication.",
    technologies: [],
  },
  {
    category: "AI",
    description: "No AI platform or model has been confirmed for publication.",
    technologies: [],
  },
  {
    category: "Tools",
    description: "Verified in this website foundation.",
    technologies: ["ESLint"],
  },
] as const satisfies readonly TechnologyCategory[];

export const collaborationPrinciples = [
  {
    title: "Named responsibility",
    description:
      "Every engagement should make decision ownership, review responsibility, and escalation paths clear.",
  },
  {
    title: "Direct communication",
    description:
      "Project communication should surface assumptions, risks, dependencies, and tradeoffs in language stakeholders can act on.",
  },
  {
    title: "Reviewable work",
    description:
      "Small, visible increments make feedback more useful and reduce the cost of discovering a mismatch late.",
  },
] as const satisfies readonly ContentCard[];

// Publish profiles only after each person has approved their name, role, bio, and image.
export const teamMembers: readonly TeamMember[] = [];

// Add positions only after the role, location, engagement type, and application route are confirmed.
export const openPositions: readonly OpenPosition[] = [];
