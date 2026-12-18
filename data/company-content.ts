import type {
  ContentCard,
  OpenPosition,
  ProcessStep,
  TeamMember,
  TechnologyCategory,
} from "@/types/company-content";

export const developmentPhilosophy = [
  {
    title: "Honest advice",
    description:
      "If something is not worth building, or there is a cheaper way, we will tell you, even if it means a smaller project for us.",
  },
  {
    title: "Simple to use",
    description:
      "Your staff and customers should understand the software without training. We design every screen with that in mind.",
  },
  {
    title: "Built to last",
    description:
      "Clean, documented code that another developer can pick up, so your software stays easy and affordable to improve.",
  },
  {
    title: "You stay in control",
    description:
      "Weekly demos, a shared task board and full ownership of your code, servers and accounts from day one.",
  },
] as const satisfies readonly ContentCard[];

export const processSteps = [
  {
    title: "Free discovery call",
    description:
      "We talk about your business, your users and what you want to achieve. No technical knowledge needed.",
    deliverable: "A clear picture of the goal and must-have features",
  },
  {
    title: "Scope & estimate",
    description:
      "We turn the conversation into a written list of features, suggest the right technology and estimate time and cost.",
    deliverable: "Written proposal with timeline and price",
  },
  {
    title: "Planning",
    description:
      "We agree milestones, priorities and who does what, so everyone knows what is coming and when.",
    deliverable: "Project plan with milestones",
  },
  {
    title: "Design",
    description:
      "Wireframes and screen designs you can click through and comment on before any code is written.",
    deliverable: "Approved designs for web and mobile",
  },
  {
    title: "Development",
    description:
      "We build in short sprints and show you working software every week, so you can give feedback early.",
    deliverable: "Weekly demos of working features",
  },
  {
    title: "Testing",
    description:
      "Every feature is tested on real phones and browsers, including the unusual cases users always find.",
    deliverable: "Tested, bug-fixed release",
  },
  {
    title: "Launch",
    description:
      "We set up hosting, publish to the app stores if needed, and make sure launch day goes smoothly.",
    deliverable: "Your product, live",
  },
  {
    title: "Support & growth",
    description:
      "We stay with you after launch for fixes, updates, security patches and new features as you grow.",
    deliverable: "Ongoing support plan",
  },
] as const satisfies readonly ProcessStep[];

// Review this list: keep only technologies the team can deliver in production.
export const technologyCategories = [
  {
    category: "Frontend",
    description: "Fast, accessible, SEO-friendly interfaces for websites and web apps.",
    technologies: ["React", "Next.js", "TypeScript", "Vue.js", "Angular", "Tailwind CSS", "HTML5 / CSS3"],
  },
  {
    category: "Backend",
    description: "Secure APIs, business logic, and integrations that scale with your users.",
    technologies: ["Node.js", "NestJS", "Express", "Python", "Django", "FastAPI", "Laravel / PHP", ".NET", "GraphQL", "REST APIs"],
  },
  {
    category: "Mobile",
    description: "Native-quality iOS and Android apps from one or two codebases.",
    technologies: ["React Native", "Flutter", "Swift (iOS)", "Kotlin (Android)", "Expo", "Firebase"],
  },
  {
    category: "Databases",
    description: "Reliable data storage, search, and caching chosen for each workload.",
    technologies: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Supabase", "Elasticsearch"],
  },
  {
    category: "Cloud & DevOps",
    description: "Automated deployments, monitoring, and infrastructure you can trust.",
    technologies: ["AWS", "Google Cloud", "Microsoft Azure", "Vercel", "Docker", "Kubernetes", "GitHub Actions", "Terraform"],
  },
  {
    category: "AI & Data",
    description: "Practical AI features: chatbots, document processing, search, and automation.",
    technologies: ["OpenAI", "Anthropic Claude", "Google Gemini", "LangChain", "RAG / vector search", "Python data stack"],
  },
  {
    category: "eCommerce & CMS",
    description: "Online stores and content platforms your team can manage without developers.",
    technologies: ["Shopify", "WooCommerce", "WordPress", "Strapi", "Sanity", "Stripe", "PayPal"],
  },
  {
    category: "Design & Quality",
    description: "Product design, testing, and delivery tooling behind every release.",
    technologies: ["Figma", "Jest", "Playwright", "Cypress", "Postman", "Jira", "Git / GitHub"],
  },
] as const satisfies readonly TechnologyCategory[];

export const collaborationPrinciples = [
  {
    title: "One point of contact",
    description:
      "A dedicated project lead who knows your project and answers your questions quickly.",
  },
  {
    title: "Plain language",
    description:
      "We explain options, risks and trade-offs without jargon, so you can make decisions with confidence.",
  },
  {
    title: "Small, visible steps",
    description:
      "Work is delivered in small pieces you can see and test, so surprises are caught early.",
  },
] as const satisfies readonly ContentCard[];

// Team section is hidden while this list is empty. Add real, approved profiles to show it.
export const teamMembers: readonly TeamMember[] = [];

// Add positions only after the role, location, engagement type, and application route are confirmed.
export const openPositions: readonly OpenPosition[] = [];
