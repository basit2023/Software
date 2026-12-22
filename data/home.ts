import { companyConfig } from "@/config/company";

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
      "Business websites, online stores and web apps that load fast and are easy for your team to update.",
    href: "/services/web-development",
  },
  {
    title: "Mobile App Development",
    description:
      "Android and iOS apps, designed, built and published to the app stores for you.",
    href: "/services/mobile-app-development",
  },
  {
    title: "Custom Software",
    description:
      "Software built around how your team works, replacing spreadsheets and tools that don't fit.",
    href: "/services/custom-software-development",
  },
  {
    title: "SaaS Development",
    description:
      "Subscription products, from a first version you can sell to a platform with thousands of users.",
    href: "/services/saas-development",
  },
  {
    title: "AI Development",
    description:
      "Chatbots, document reading and automation, each aimed at one clear job in your business.",
    href: "/services/ai-development",
  },
  {
    title: "ERP & CRM Development",
    description:
      "Systems for sales, stock, HR and accounts, so leads and numbers stop getting lost.",
    href: "/services/erp-development",
  },
  {
    title: "UI/UX Design",
    description:
      "Screens your customers understand at a glance, tested as clickable prototypes before any code.",
    href: "/services/ui-ux-design",
  },
  {
    title: "Cloud & DevOps",
    description:
      "Hosting, automatic deployments, backups and monitoring, so your app stays online.",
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
  { value: `${companyConfig.responseTime.match(/\d+/)?.[0] ?? "24"}h`, label: "Reply to every enquiry" },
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
    href: "/quote",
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
    href: "/hire-developers",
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
    href: "/hire-developers",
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
      "Experienced developers plan the system and check every release before it goes live.",
  },
  {
    title: "Transparent from day one",
    description:
      "Written scope, weekly demos, shared task boards, and honest updates. You always know what is done and what is next.",
  },
  {
    title: "Code that's easy to build on",
    description:
      "Clean, documented code and automatic deployments, so adding features later stays quick and affordable.",
  },
  {
    title: "Business-first thinking",
    description:
      "We suggest the simplest way to reach your goal, so you launch sooner and spend your budget where it counts.",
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
    question: "How long does it take to build an app or website?",
    answer:
      "A business website often takes 2–4 weeks, an MVP web or mobile app 6–12 weeks, and larger platforms are delivered in phases. You get a timeline with milestones before work begins.",
  },
  {
    question: "Do you work with international clients?",
    answer:
      "Yes. As an offshore software development company we work remotely with clients across timezones, whether you're in the USA, UK, UAE, Saudi Arabia, Canada, Australia or Europe. We agree overlapping working hours, hold regular calls and show you a demo every week, so outsourcing feels like working with your own team.",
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
      "We don't disappear. Every project includes a support period, and our software maintenance and support services cover updates, backups, security and new features every month.",
  },
] as const;
