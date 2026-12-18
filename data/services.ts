import type { ServicePageData } from "@/types/service";

export const services: readonly ServicePageData[] = [
  {
    slug: "web-development",
    name: "Web Development",
    eyebrow: "Websites & web apps",
    summary:
      "Fast, mobile-friendly websites and web applications that turn visitors into customers and are easy for your team to update.",
    seoDescription:
      "Website and web application development by Codevera: fast, mobile-friendly, SEO-ready sites, portals and dashboards built with React, Next.js, Laravel and WordPress.",
    problem: {
      title: "A good-looking website isn't enough",
      description:
        "Slow pages, confusing menus and weak calls to action quietly lose you customers every day, and a site that only a developer can edit quickly falls out of date.",
    },
    solution: {
      title: "A website built to bring you business",
      description:
        "We plan the pages around what your customers are looking for, design a clear path to contact or buy, and build it fast, secure and easy for you to update.",
    },
    included: ["Page structure & content planning", "Custom design for desktop and mobile", "Development & CMS setup", "Speed, SEO & launch"],
    features: ["Loads fast on any device", "Search-engine friendly", "Easy content editing", "Contact forms, WhatsApp & lead capture"],
    technologies: ["React & Next.js", "Laravel / PHP", "WordPress & WooCommerce", "Node.js APIs"],
    faqs: [
      { question: "How long does a website take?", answer: "A business website usually takes 2–4 weeks. Web applications, portals and dashboards take longer depending on features; you get a timeline in your proposal." },
      { question: "Will I be able to update the website myself?", answer: "Yes. We set up an easy admin panel or CMS and show you how to edit pages, blogs and products without a developer." },
    ],
  },
  {
    slug: "mobile-app-development",
    name: "Mobile App Development",
    eyebrow: "Android & iOS apps",
    summary:
      "Android and iOS apps your customers and staff enjoy using, from the first design to publishing on the App Store and Google Play.",
    seoDescription:
      "Mobile app development for Android and iOS by Codevera: Flutter and React Native apps, app design, backend APIs, testing and App Store / Google Play publishing.",
    problem: {
      title: "Users delete apps that frustrate them",
      description:
        "Confusing screens, slow loading and crashes on certain phones lead to bad reviews and uninstalls, and app store rejections can delay your launch by weeks.",
    },
    solution: {
      title: "Apps designed for real people on real phones",
      description:
        "We design simple, familiar screens, build one codebase for both Android and iOS where it makes sense, test on real devices and handle store publishing for you.",
    },
    included: ["App planning & UI/UX design", "Android & iOS development", "Backend, APIs & admin panel", "Testing & store publishing"],
    features: ["Works smoothly on Android and iOS", "Push notifications", "Login, payments & maps integrations", "Works on slow or patchy connections"],
    technologies: ["Flutter", "React Native", "Swift & Kotlin", "Firebase & REST APIs"],
    faqs: [
      { question: "Do I need separate apps for Android and iOS?", answer: "Usually not. With Flutter or React Native we build one codebase for both, which saves time and money. Native apps are better only for some device-heavy features." },
      { question: "Do you publish the app to the stores?", answer: "Yes. We prepare the store listings, handle submission to Google Play and the App Store, and fix anything the reviewers ask for." },
    ],
  },
  {
    slug: "custom-software-development",
    name: "Custom Software Development",
    eyebrow: "Software built for your business",
    summary:
      "Business software built around how your team actually works, replacing spreadsheets, paperwork and tools that don't quite fit.",
    seoDescription:
      "Custom software development by Codevera: business systems, portals, dashboards and automation built around your workflows, with web and mobile access.",
    problem: {
      title: "Off-the-shelf tools force you to work their way",
      description:
        "Teams end up juggling spreadsheets, WhatsApp groups and several apps that don't talk to each other, so work is duplicated and important details slip through.",
    },
    solution: {
      title: "One system that fits your process",
      description:
        "We map your workflow, then build a single system with the right screens for each role, automation for repetitive work and reports that show what is happening.",
    },
    included: ["Workflow mapping", "System design & prototypes", "Development of web and mobile access", "Data migration, training & support"],
    features: ["Role-based access", "Automated tasks & notifications", "Dashboards & reports", "Integrations with tools you already use"],
    technologies: ["Laravel / Node.js / Python backends", "React web apps", "Flutter mobile apps", "MySQL & PostgreSQL"],
    faqs: [
      { question: "Is custom software expensive?", answer: "It costs more up front than a subscription tool, but there are no per-user fees and it fits your process exactly. We often start with a smaller first version to control cost." },
      { question: "Can you connect it with our existing tools?", answer: "Usually, yes. We can integrate with accounting software, payment gateways, email, SMS, WhatsApp and most tools that offer an API." },
    ],
  },
  {
    slug: "saas-development",
    name: "SaaS Development",
    eyebrow: "Software as a service",
    summary:
      "Subscription software products, from a lean first version (MVP) to a platform ready for thousands of customers.",
    seoDescription:
      "SaaS development by Codevera: MVPs, multi-tenant platforms, subscriptions and billing, user management, dashboards and scalable cloud hosting.",
    problem: {
      title: "Most SaaS ideas spend too long before launch",
      description:
        "Founders often build too many features before real customers try the product, or launch on foundations that cannot handle billing, teams and growth.",
    },
    solution: {
      title: "Launch lean, then grow on solid ground",
      description:
        "We help you choose the smallest version worth launching, build it with subscriptions, accounts and security done properly, and keep improving it as customers sign up.",
    },
    included: ["MVP scoping", "Product design", "Platform development", "Hosting, monitoring & ongoing development"],
    features: ["Sign-up, teams & permissions", "Subscriptions & payments (Stripe and others)", "Admin dashboard & analytics", "Scales as you grow"],
    technologies: ["Next.js & React", "Node.js / Laravel", "PostgreSQL", "AWS / Vercel & Stripe"],
    faqs: [
      { question: "How fast can an MVP be ready?", answer: "A focused MVP typically takes 6–12 weeks, depending on features. We help you cut scope to what you need to start getting paying customers." },
      { question: "Can it handle many customers later?", answer: "Yes. We build multi-tenant foundations and cloud hosting that can grow with you, without over-spending on infrastructure on day one." },
    ],
  },
  {
    slug: "ai-development",
    name: "AI Development",
    eyebrow: "Practical AI for business",
    summary:
      "Practical AI features such as chatbots, document processing, smart search and automation that save your team real time.",
    seoDescription:
      "AI development by Codevera: AI chatbots, document and data extraction, smart search, content generation and workflow automation using OpenAI, Claude and Gemini.",
    problem: {
      title: "AI hype doesn't pay the bills",
      description:
        "Many businesses know AI could help but aren't sure where to start, or have tried tools that sounded impressive and never fitted into daily work.",
    },
    solution: {
      title: "AI aimed at one clear job",
      description:
        "We start with a specific task, such as answering customer questions or reading invoices, build an AI feature for it, test it on your real data and connect it to your existing systems.",
    },
    included: ["Use-case workshop", "Prototype on your data", "Integration into your website, app or system", "Monitoring & improvement"],
    features: ["AI chatbots & assistants", "Document & data extraction", "Smart search over your content", "Automated summaries & drafts"],
    technologies: ["OpenAI", "Anthropic Claude", "Google Gemini", "Python, LangChain & vector search"],
    faqs: [
      { question: "Is our data safe with AI?", answer: "We use business-grade AI services that do not train on your data, limit what is sent to them, and can keep sensitive processing inside your own systems." },
      { question: "Can AI be added to software we already have?", answer: "Yes. AI features are usually added to an existing website, CRM or app rather than built as a separate product." },
    ],
  },
  {
    slug: "erp-development",
    name: "ERP Development",
    eyebrow: "Run your whole business in one place",
    summary:
      "ERP systems that connect inventory, sales, purchasing, HR and accounts, so everyone works from the same numbers.",
    seoDescription:
      "Custom ERP development by Codevera: inventory, sales, purchasing, HR, payroll and accounting modules in one system, with dashboards and mobile access.",
    problem: {
      title: "Every department has its own version of the truth",
      description:
        "When stock, sales, purchases and HR live in separate spreadsheets, numbers never match, reports take days and mistakes are expensive.",
    },
    solution: {
      title: "One connected system, built module by module",
      description:
        "We build the modules you need first, connect them so data flows automatically, and add more as your business grows.",
    },
    included: ["Process mapping per department", "Module design", "Development & data migration", "Training & support"],
    features: ["Inventory & warehouses", "Sales, purchasing & invoicing", "HR, attendance & payroll", "Real-time dashboards & reports"],
    technologies: ["Laravel / Node.js", "React admin panels", "MySQL / PostgreSQL", "Mobile apps for field staff"],
    faqs: [
      { question: "Should we build an ERP or buy one?", answer: "If a ready-made ERP fits your process, buying can be cheaper. Custom ERP makes sense when your workflow is unique or licence fees keep growing. We'll advise honestly." },
      { question: "Can we start with only a few modules?", answer: "Yes, and we recommend it. Most clients start with one or two modules, then add more once the team is comfortable." },
    ],
  },
  {
    slug: "crm-development",
    name: "CRM Development",
    eyebrow: "Sales & customer management",
    summary:
      "CRMs that capture every lead automatically, share them with your sales team and make sure nobody forgets a follow-up.",
    seoDescription:
      "Custom CRM development by Codevera: automatic lead capture, lead distribution, follow-up reminders, bookings, sales pipeline, reports and a mobile app for agents.",
    problem: {
      title: "Leads slip through the cracks",
      description:
        "Enquiries arrive from your website, ads, calls and WhatsApp. Without one system, some are contacted twice, some never, and follow-ups depend on memory.",
    },
    solution: {
      title: "Every lead captured, assigned and followed up",
      description:
        "We build a CRM where leads land automatically, are assigned by your rules, and every call, follow-up and booking is tracked. We have built exactly this for a sales team.",
    },
    included: ["Sales process mapping", "CRM design", "Development & integrations", "Agent mobile app & training"],
    features: ["Automatic lead capture", "Lead distribution (round-robin and rules)", "Follow-up reminders & bookings", "Pipeline & performance reports"],
    technologies: ["Web CRM & admin panel", "Android & iOS agent app", "Website, ads & WhatsApp integrations", "Email & SMS notifications"],
    faqs: [
      { question: "Why not just use an existing CRM?", answer: "Ready-made CRMs work well for standard sales. A custom CRM fits your exact process, has no per-user fees, and can include features like your own lead distribution rules." },
      { question: "Can leads come in from our website and ads automatically?", answer: "Yes. Website forms, landing pages and most ad platforms can send leads straight into the CRM in real time." },
    ],
  },
  {
    slug: "api-development",
    name: "API Development",
    eyebrow: "Integrations & backends",
    summary:
      "Secure APIs and integrations that connect your apps, website, payment gateways and third-party tools.",
    seoDescription:
      "API development and integrations by Codevera: REST and GraphQL APIs, mobile app backends, payment gateway, SMS, WhatsApp and third-party system integrations.",
    problem: {
      title: "Systems that don't talk to each other",
      description:
        "When your website, app and back-office tools can't share data, your team copies information by hand and customers see out-of-date details.",
    },
    solution: {
      title: "Reliable connections between your systems",
      description:
        "We build well-documented, secure APIs and integrations so data moves automatically and reliably between the tools you use.",
    },
    included: ["Integration planning", "API design & documentation", "Development & testing", "Monitoring & maintenance"],
    features: ["REST & GraphQL APIs", "Payment, SMS & WhatsApp integrations", "Secure authentication", "Clear documentation for other developers"],
    technologies: ["Node.js / NestJS", "Laravel", "Python / FastAPI", "Postman & OpenAPI"],
    faqs: [
      { question: "Can you build the backend for our mobile app?", answer: "Yes. We build the API, database and admin panel that power your mobile app, or connect it to your existing system." },
      { question: "Will other developers be able to use the API?", answer: "Yes. Every API comes with clear documentation so your team or partners can work with it." },
    ],
  },
  {
    slug: "ui-ux-design",
    name: "UI/UX Design",
    eyebrow: "Product & interface design",
    summary:
      "Clear, attractive designs for websites, apps and dashboards, tested with clickable prototypes before development starts.",
    seoDescription:
      "UI/UX design by Codevera: user research, wireframes, clickable Figma prototypes and polished interfaces for websites, mobile apps and business software.",
    problem: {
      title: "Confusing screens cost you customers",
      description:
        "If users can't find what they need in seconds, they leave, and fixing a confusing design after development costs far more than getting it right first.",
    },
    solution: {
      title: "Design first, build with confidence",
      description:
        "We map user journeys, sketch wireframes and create clickable prototypes you can try and share before any code is written.",
    },
    included: ["User journeys & wireframes", "Visual design", "Clickable prototypes", "Design system & developer handover"],
    features: ["Designs for web and mobile", "Consistent, reusable components", "Accessible, readable layouts", "Ready-to-build Figma files"],
    technologies: ["Figma", "FigJam", "Prototyping & user testing", "Design systems"],
    faqs: [
      { question: "Can you design an app we will build elsewhere?", answer: "Yes. We deliver complete Figma files and a design system that any development team can build from." },
      { question: "Do you redesign existing apps and websites?", answer: "Yes. We review what isn't working, then redesign the most important screens first." },
    ],
  },
  {
    slug: "cloud-devops",
    name: "Cloud & DevOps",
    eyebrow: "Hosting, deployment & monitoring",
    summary:
      "Reliable hosting, automatic deployments and monitoring, so your software stays fast, secure and online.",
    seoDescription:
      "Cloud and DevOps services by Codevera: AWS, Google Cloud and Azure hosting, CI/CD pipelines, Docker, backups, monitoring and server security.",
    problem: {
      title: "Downtime and risky releases",
      description:
        "Manual deployments, missing backups and no monitoring mean a single mistake can take your site or app offline, often without anyone noticing.",
    },
    solution: {
      title: "Hosting and releases you don't have to worry about",
      description:
        "We set up the right cloud hosting, automate deployments, schedule backups and add monitoring that alerts us before your customers notice a problem.",
    },
    included: ["Hosting setup or migration", "Automatic deployments (CI/CD)", "Backups & security hardening", "Monitoring & alerts"],
    features: ["Separate test and live environments", "One-click, repeatable releases", "Daily backups", "Uptime and error alerts"],
    technologies: ["AWS, Google Cloud & Azure", "Docker & Kubernetes", "GitHub Actions", "Vercel & DigitalOcean"],
    faqs: [
      { question: "Which cloud provider should we use?", answer: "It depends on your app, budget and location. Many projects run well and affordably on Vercel or DigitalOcean; larger systems often suit AWS or Google Cloud." },
      { question: "Can you take over hosting for an existing app?", answer: "Yes. We review your current setup, migrate it safely if needed, and add backups and monitoring." },
    ],
  },
];

export function getServiceBySlug(slug: string): ServicePageData | undefined {
  return services.find((service) => service.slug === slug);
}
