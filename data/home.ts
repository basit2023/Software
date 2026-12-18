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
  { name: "React", purpose: "Interactive web interfaces." },
  { name: "Next.js", purpose: "Fast, SEO-friendly websites and web apps." },
  { name: "Node.js", purpose: "Scalable APIs and backends." },
  { name: "Python", purpose: "AI, data, and backend services." },
  { name: "Flutter", purpose: "Cross-platform mobile apps." },
  { name: "React Native", purpose: "Cross-platform mobile apps." },
  { name: "Laravel", purpose: "Business web applications." },
  { name: "PostgreSQL", purpose: "Reliable relational data." },
  { name: "AWS", purpose: "Cloud hosting and infrastructure." },
  { name: "OpenAI", purpose: "AI features and automation." },
];

/** Concrete commitments shown under the hero. Only publish what the team honours. */
export const commitments = [
  { value: "24h", label: "Reply to every enquiry" },
  { value: "Free", label: "Consultation & estimate" },
  { value: "100%", label: "Source code ownership" },
  { value: "Weekly", label: "Demos & progress updates" },
] as const;

export const engagementModels = [
  {
    title: "Fixed-Price Project",
    bestFor: "Best for clear scope: websites, MVPs, and defined features",
    points: [
      "Agreed scope, timeline, and price before work starts",
      "Milestone-based payments",
      "Free support period after launch",
    ],
    cta: "Get a fixed quote",
  },
  {
    title: "Dedicated Team",
    bestFor: "Best for growing products and long-term roadmaps",
    points: [
      "Developers, designer, QA, and project manager",
      "Monthly billing, scale the team up or down",
      "Works in your tools, sprints, and timezone overlap",
    ],
    cta: "Build my team",
    featured: true,
  },
  {
    title: "Hire Developers",
    bestFor: "Best for adding skills to your in-house team",
    points: [
      "React, Node.js, Python, Flutter, and more",
      "Start in days, not months",
      "Hourly or monthly engagement, no long lock-in",
    ],
    cta: "Hire developers",
  },
] as const;

export const comparisonRows = [
  { label: "Clear written scope, timeline, and quote", us: true, freelancer: false, agency: true },
  { label: "Full team: design, development, QA, PM", us: true, freelancer: false, agency: true },
  { label: "Direct access to the developers building your product", us: true, freelancer: true, agency: false },
  { label: "Affordable pricing for startups and SMEs", us: true, freelancer: true, agency: false },
  { label: "You own 100% of the code and accounts", us: true, freelancer: false, agency: false },
  { label: "Support and maintenance after launch", us: true, freelancer: false, agency: true },
] as const;

export const nextSteps = [
  {
    title: "Share your idea",
    description: "Send a message, WhatsApp, or the quote form. A few lines is enough to start.",
  },
  {
    title: "Free discovery call",
    description: "A 30-minute call with a senior developer to understand goals, users, and must-have features.",
  },
  {
    title: "Proposal & estimate",
    description: "You receive scope, technology, timeline, and cost, usually within 2–3 business days.",
  },
] as const;

export const whyChooseUs = [
  {
    title: "Senior-led delivery",
    description:
      "Experienced engineers plan the architecture and review every release, so quality does not depend on luck.",
  },
  {
    title: "Transparent from day one",
    description:
      "Written scope, weekly demos, shared task boards, and honest updates. You always know what is done and what is next.",
  },
  {
    title: "Built to scale and maintain",
    description:
      "Clean, typed, documented code and automated deployments make future features cheaper, not harder.",
  },
  {
    title: "Business-first thinking",
    description:
      "We suggest the simplest solution that reaches your goal, launching faster and spending your budget where it matters.",
  },
] as const;


export const industries = [
  { name: "Healthcare", examples: ["Patient portals", "Telemedicine apps", "Clinic management"] },
  { name: "Fintech", examples: ["Payment integrations", "Lending & wallets", "Dashboards & reporting"] },
  { name: "eCommerce & Retail", examples: ["Online stores", "Marketplaces", "Inventory & POS"] },
  { name: "Education", examples: ["Learning platforms (LMS)", "School management", "Online courses"] },
  { name: "Real Estate", examples: ["Property portals", "CRM for agents", "Booking & listings"] },
  { name: "Logistics", examples: ["Fleet tracking", "Delivery apps", "Warehouse systems"] },
  { name: "Startups & SaaS", examples: ["MVP development", "Subscription platforms", "Product scaling"] },
  { name: "Travel & Hospitality", examples: ["Booking engines", "Hotel management", "Travel apps"] },
] as const;

export const developmentProcess = [
  { title: "Discovery call", description: "We learn about your business, your users and what success looks like. Free, no obligation." },
  { title: "Scope & estimate", description: "A written plan with features, technology, timeline and a clear price." },
  { title: "Design", description: "Wireframes and visual designs you can click through before any code is written." },
  { title: "Development", description: "Built in one- or two-week sprints, with a demo of working software every week." },
  { title: "Testing", description: "Manual and automated testing on real devices and browsers." },
  { title: "Launch", description: "We deploy, set up monitoring and make sure everything runs smoothly on day one." },
  { title: "Support & growth", description: "Bug fixes, updates and new features as your product and business grow." },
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
    question: "How much does it cost to build a website, app, or custom software?",
    answer:
      "It depends on features, integrations, and design. A business website usually costs far less than a custom web or mobile app. Share your idea and we will send a free, itemised estimate, usually with a few options to fit your budget.",
  },
  {
    question: "How long does a typical project take?",
    answer:
      "A business website often takes 2–4 weeks, an MVP web or mobile app 6–12 weeks, and larger platforms are delivered in phases. You get a timeline with milestones before work begins.",
  },
  {
    question: "Do you work with international clients?",
    answer:
      "Yes. We work remotely with clients across different countries and timezones, with regular calls, shared task boards, and weekly demos so you stay in control.",
  },
  {
    question: "Will I own the source code?",
    answer:
      "Yes. You own 100% of the source code, designs, and accounts once the project is paid for. We are also happy to sign an NDA before you share your idea.",
  },
  {
    question: "What do I need to get started?",
    answer:
      "Just a short description of what you want to build, who it's for, and any examples you like. We'll help you work out the rest on a free call.",
  },
  {
    question: "Can you work with my existing website, app or code?",
    answer:
      "Yes. We often take over, fix, speed up or extend existing projects. We start with a quick review and tell you honestly whether to improve it or rebuild.",
  },
  {
    question: "Which technology will you use?",
    answer:
      "We recommend proven, popular technology that suits your project and budget, such as React, Next.js, Laravel, Node.js, Flutter or WordPress, so it's easy to maintain and hire for later.",
  },
  {
    question: "What happens after launch?",
    answer:
      "We don't disappear. Every project includes a support period, and we offer monthly maintenance plans for updates, backups, security and new features.",
  },
] as const;
