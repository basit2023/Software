import type { ServicePageData } from "@/types/service";

export const services: readonly ServicePageData[] = [
  {
    slug: "web-development",
    name: "Web Development",
    eyebrow: "Websites & web apps",
    summary:
      "Fast, mobile-friendly websites and web applications that turn visitors into customers and are easy for your team to update.",
    seoDescription:
      "Web application development services and ecommerce development by Codevera: fast, SEO-ready websites, online stores, portals and dashboards built with React, Next.js, Laravel and WordPress.",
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
    seoTitle: "Mobile App Development Services for Android & iOS",
    eyebrow: "Android & iOS apps",
    summary:
      "Mobile app development services for Android and iOS: apps your customers and staff enjoy using, from the first design to publishing on the App Store and Google Play.",
    seoDescription:
      "Mobile app development services for Android and iOS: Flutter and React Native apps, app design, backend APIs, testing and App Store / Google Play publishing. Free quote.",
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
      { question: "How long does it take to build an app?", answer: "A first version of a mobile app usually takes 6–12 weeks, depending on the number of screens, features and integrations. Simple apps can be faster; larger apps are released in phases. You get a timeline with milestones before work starts." },
      { question: "Do you publish the app to the stores?", answer: "Yes. We prepare the store listings, handle submission to Google Play and the App Store, and fix anything the reviewers ask for." },
    ],
  },
  {
    slug: "custom-software-development",
    name: "Custom Software Development",
    seoTitle: "Custom Software Development Services",
    eyebrow: "Software built for your business",
    summary:
      "Business software built around how your team actually works, replacing spreadsheets, paperwork and tools that don't quite fit.",
    seoDescription:
      "Custom software development company building business systems, portals, dashboards and automation around your workflows. Bespoke software with web and mobile access.",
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
      { question: "How much does custom software development cost?", answer: "It costs more up front than a subscription tool, but there are no per-user fees and it fits your process exactly. The price depends on the number of features, users and integrations. We often start with a smaller first version to control cost, and the estimate is free." },
      { question: "Can you connect it with our existing tools?", answer: "Usually, yes. We can integrate with accounting software, payment gateways, email, SMS, WhatsApp and most tools that offer an API." },
    ],
  },
  {
    slug: "saas-development",
    name: "SaaS Development",
    seoTitle: "SaaS Development Company & MVP Development Services",
    eyebrow: "Software as a service",
    summary:
      "We're a SaaS development company that takes subscription products from a lean first version (MVP) to a platform ready for thousands of customers.",
    seoDescription:
      "SaaS development company offering MVP development services, multi-tenant platforms, subscriptions and billing, user management, dashboards and scalable cloud hosting.",
    problem: {
      title: "Most SaaS ideas spend too long before launch",
      description:
        "Founders often build too many features before real customers try the product, or launch on foundations that cannot handle billing, teams and growth.",
    },
    solution: {
      title: "Launch small, then grow",
      description:
        "We help you choose the smallest version worth launching, build it with subscriptions, accounts and security done properly, and keep improving it as customers sign up.",
    },
    included: ["MVP scoping", "Product design", "Platform development", "Hosting, monitoring & ongoing development"],
    features: ["Sign-up, teams & permissions", "Subscriptions & payments (Stripe and others)", "Admin dashboard & analytics", "Scales as you grow"],
    technologies: ["Next.js & React", "Node.js / Laravel", "PostgreSQL", "AWS / Vercel & Stripe"],
    faqs: [
      { question: "Do you offer MVP development services?", answer: "Yes. Most of our SaaS work starts as an MVP: the smallest version of your product that real customers can sign up for and pay for. We help you decide what goes into it, build it, and keep improving it after launch." },
      { question: "How fast can an MVP be ready?", answer: "A focused MVP typically takes 6–12 weeks, depending on features. We help you cut scope to what you need to start getting paying customers." },
      { question: "Can it handle many customers later?", answer: "Yes. We build multi-tenant foundations and cloud hosting that can grow with you, without over-spending on infrastructure on day one." },
    ],
  },
  {
    slug: "ai-development",
    name: "AI Development",
    seoTitle: "AI Development Services: Chatbots & Automation",
    eyebrow: "Practical AI for business",
    summary:
      "AI development services for real business tasks: chatbots, document processing, smart search and automation that save your team real time.",
    seoDescription:
      "AI development services: AI chatbots, document and data extraction, smart search and workflow automation built with OpenAI, Claude and Gemini, and added to your existing systems.",
    problem: {
      title: "AI tools that never get used",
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
    seoTitle: "Custom ERP Software Development Services",
    eyebrow: "Run your whole business in one place",
    summary:
      "ERP systems that connect inventory, sales, purchasing, HR and accounts, so everyone works from the same numbers.",
    seoDescription:
      "Custom ERP development by Codevera: inventory, sales, purchasing, HR, payroll and accounting modules in one system, with dashboards and mobile access.",
    problem: {
      title: "Every department has different numbers",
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
    seoTitle: "Custom CRM Development for Sales Teams",
    eyebrow: "Sales & customer management",
    summary:
      "CRMs that capture every lead automatically, share them with your sales team and make sure nobody forgets a follow-up.",
    seoDescription:
      "Custom CRM development, including real estate software: automatic lead capture, lead distribution, follow-up reminders, bookings, sales pipeline, reports and an agent mobile app.",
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
    seoTitle: "API Development & Integration Services",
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
      title: "Your systems, sharing data on their own",
      description:
        "We build secure, documented APIs and integrations so your tools share data automatically, and nobody has to copy it by hand.",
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
    seoTitle: "UI/UX Design Services for Apps & Websites",
    eyebrow: "Product & interface design",
    summary:
      "Clear, attractive designs for websites, apps and dashboards, tested with clickable prototypes before development starts.",
    seoDescription:
      "UI/UX design services: user research, wireframes, clickable Figma prototypes and polished interfaces for websites, mobile apps and business software.",
    problem: {
      title: "Confusing screens cost you customers",
      description:
        "If users can't find what they need in seconds, they leave, and fixing a confusing design after development costs far more than getting it right first.",
    },
    solution: {
      title: "Design it first, then build it",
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
    seoTitle: "Cloud, DevOps & Software Maintenance Services",
    eyebrow: "Hosting, deployment & monitoring",
    summary:
      "Reliable hosting, automatic deployments and monitoring, so your software stays fast, secure and online.",
    seoDescription:
      "Cloud, DevOps and software maintenance and support services: AWS, Google Cloud and Azure hosting, CI/CD, backups, monitoring, security updates and bug fixes.",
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
      { question: "Do you offer software maintenance and support services?", answer: "Yes. Our monthly maintenance and support plans cover bug fixes, security updates, backups, monitoring and small improvements, for software we built and for apps built by someone else." },
      { question: "Which cloud provider should we use?", answer: "It depends on your app, budget and location. Many projects run well and affordably on Vercel or DigitalOcean; larger systems often suit AWS or Google Cloud." },
      { question: "Can you take over hosting for an existing app?", answer: "Yes. We review your current setup, migrate it safely if needed, and add backups and monitoring." },
    ],
  },
];

export function getServiceBySlug(slug: string): ServicePageData | undefined {
  return services.find((service) => service.slug === slug);
}
