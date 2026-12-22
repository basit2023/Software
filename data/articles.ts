import type { Article, EditorialTopic } from "@/types/article";

/**
 * Blog articles. Read each one before launch: it is published under the
 * Codevera name. To add a new article, copy one record and change it.
 */

const team = { name: "Codevera Team", role: "Software studio" } as const;
const review = { reviewedBy: "Codevera Team", reviewedAt: "2026-12-17" } as const;

export const articles: readonly Article[] = [
  {
    title: "How to Outsource Software Development: In-House vs Outsourced",
    slug: "how-to-outsource-software-development",
    status: "published",
    author: team,
    review: { reviewedBy: "Codevera Team", reviewedAt: "2026-12-22" },
    publishedAt: "2026-12-22",
    updatedAt: null,
    featuredImage: {
      src: "/images/photos/developers-at-work.jpg",
      alt: "Developers working together at their laptops",
      width: 1600,
      height: 1067,
    },
    excerpt:
      "Should you hire your own developers or outsource the work? A practical comparison, and a step-by-step guide to outsourcing software development without the usual problems.",
    introduction: [
      "Most businesses that need software face the same choice: build an in-house team, or outsource the work to a development company. Both can work well. Both can go badly wrong.",
      "Here is how we'd compare in-house vs outsourced development, and how to outsource software development so you get working software, on time, that you fully own.",
    ],
    content: [
      { type: "heading", level: 2, id: "in-house-vs-outsourced", text: "In-house vs outsourced development" },
      {
        type: "paragraph",
        text: "An in-house team makes sense when software is your core product and you need people working on it every day for years. Outsourcing makes sense when you need to launch faster, need skills you don't have, or can't justify the cost of hiring a full team.",
      },
      {
        type: "list",
        items: [
          "Cost: in-house means salaries, benefits, equipment and recruiting fees. Outsourcing means you pay for the work, and offshore teams usually cost less than local hires.",
          "Speed: hiring a good developer can take months. An outsourced team can usually start within days or weeks.",
          "Skills: one in-house developer rarely covers design, frontend, backend, mobile and testing. A development company brings all of them.",
          "Control: an in-house team sits next to you. With outsourcing, control comes from a written scope, weekly demos and a shared task board.",
          "Long term: in-house knowledge stays in the company. With outsourcing, insist on documentation and full access to the code so you're never dependent on one vendor.",
        ],
      },
      {
        type: "callout",
        title: "A common middle path",
        text: "Many companies keep one technical person in-house and outsource the rest, or start with an outsourced team and hire in-house once the product is proven. You can also hire dedicated developers who work only on your product, inside your own tools.",
      },
      { type: "heading", level: 2, id: "how-to-outsource", text: "How to outsource software development, step by step" },
      {
        type: "list",
        ordered: true,
        items: [
          "Write down the problem, not just the features: who will use the software, what they need to do, and how you'll know it's working.",
          "Separate must-haves from nice-to-haves, so the first version stays small and affordable.",
          "Shortlist two or three companies that have built something similar, and ask to see or hear about that work.",
          "Compare written proposals, not just prices. Check each one includes design, testing, launch and support.",
          "Agree how you'll see progress: weekly demos, a shared task board and one point of contact.",
          "Make sure the contract says you own the code, designs and accounts, and sign an NDA if your idea is sensitive.",
          "Start with a small first milestone. It's the cheapest way to find out how well you work together.",
        ],
      },
      { type: "heading", level: 2, id: "offshore-tips", text: "Making offshore development work" },
      {
        type: "list",
        items: [
          "Agree a few overlapping working hours every day for calls and quick questions.",
          "Keep decisions in writing, in the task board or a shared document, not only in calls.",
          "Ask for access to the code repository and hosting from day one.",
          "Judge progress by working software you can click through, not by status reports.",
        ],
      },
      {
        type: "paragraph",
        text: "Outsourcing goes wrong when the scope is vague and progress is invisible. Fix those two things and it becomes one of the fastest, most cost-effective ways to get good software built.",
      },
    ],
    categories: ["Planning"],
    tags: ["Software outsourcing", "Offshore development", "Hiring"],
    relatedServices: [
      { name: "Web Development", href: "/services/web-development" },
      { name: "Custom Software Development", href: "/services/custom-software-development" },
    ],
    relatedArticleSlugs: ["how-to-choose-a-software-development-company", "what-affects-the-cost-of-a-website-or-app"],
    seo: {
      title: "How to Outsource Software Development (In-House vs Outsourced)",
      description:
        "In-house vs outsourced development compared on cost, speed, skills and control, plus a step-by-step guide to outsourcing software development to an offshore team.",
    },
  },
  {
    title: "Custom CRM vs Ready-Made CRM: Which Is Right for Your Sales Team?",
    slug: "custom-crm-vs-ready-made-crm",
    status: "published",
    author: team,
    review,
    publishedAt: "2026-12-17",
    updatedAt: null,
    featuredImage: {
      src: "/images/projects/sales-crm.jpg",
      alt: "Sales analytics dashboard on a laptop screen",
      width: 1600,
      height: 1067,
    },
    excerpt:
      "Ready-made CRMs are quick to start with, but many sales teams outgrow them. Here is how to decide whether to subscribe or build your own.",
    introduction: [
      "If leads are getting lost between spreadsheets, WhatsApp and email, you need a CRM. The real question is whether to subscribe to an existing one or have one built around your sales process.",
      "We have built a complete sales CRM with automatic lead capture, lead distribution, follow-ups and bookings, so here is our honest view of when each option makes sense.",
    ],
    content: [
      { type: "heading", level: 2, id: "when-ready-made-works", text: "When a ready-made CRM is the right choice" },
      {
        type: "list",
        items: [
          "Your sales process is fairly standard: lead, call, proposal, close.",
          "You have a small team and want to start this week.",
          "You don't need deep integration with your own systems.",
          "Per-user monthly fees are affordable at your team size.",
        ],
      },
      { type: "heading", level: 2, id: "when-custom-wins", text: "When a custom CRM pays off" },
      {
        type: "list",
        items: [
          "Leads arrive from many sources and must be assigned by your own rules, such as round-robin, by city, by project or by agent availability.",
          "You need features off-the-shelf tools charge extra for or can't do, such as bookings, site visits, inventory or commission tracking.",
          "Your team is growing and per-user fees keep rising every month.",
          "You want your data, your workflow and your software fully owned by you.",
        ],
      },
      {
        type: "callout",
        title: "A real example",
        text: "For one sales team, we built a CRM where leads from web forms and campaigns land automatically, get distributed to agents, and every follow-up and booking is tracked, with a mobile app for agents on the move.",
      },
      { type: "heading", level: 2, id: "features-that-matter", text: "Features that make the biggest difference" },
      {
        type: "list",
        ordered: true,
        items: [
          "Automatic lead capture, so nobody has to copy and paste leads.",
          "Lead distribution rules, so leads are shared fairly and contacted fast.",
          "Follow-up reminders, because forgotten follow-ups lose more deals than anything else.",
          "A clear pipeline that shows every deal and its stage at a glance.",
          "Manager dashboards to see workload and activity per agent.",
          "A mobile app for agents who work outside the office.",
        ],
      },
      { type: "heading", level: 2, id: "start-small", text: "Start small, then grow" },
      {
        type: "paragraph",
        text: "A custom CRM doesn't have to be a huge project. Most teams start with lead capture, distribution and follow-ups, then add bookings, reports and integrations once the team is using it every day.",
      },
    ],
    categories: ["Business Software"],
    tags: ["CRM", "Sales", "Lead management"],
    relatedServices: [
      { name: "CRM Development", href: "/services/crm-development" },
      { name: "Custom Software Development", href: "/services/custom-software-development" },
    ],
    relatedArticleSlugs: ["how-to-choose-a-software-development-company", "what-affects-the-cost-of-a-website-or-app"],
    seo: {
      title: "Custom CRM vs Ready-Made CRM: Which Should You Choose?",
      description:
        "Compare custom and ready-made CRMs: costs, lead distribution, follow-ups, ownership and when building your own sales CRM pays off.",
    },
  },
  {
    title: "How Much Does Custom Software Development Cost? What Affects the Price",
    slug: "what-affects-the-cost-of-a-website-or-app",
    status: "published",
    author: team,
    review,
    publishedAt: "2026-12-16",
    updatedAt: null,
    featuredImage: {
      src: "/images/photos/wireframe-sketch.jpg",
      alt: "Hand-drawn website wireframe on paper",
      width: 1600,
      height: 1200,
    },
    excerpt:
      "Two projects that sound the same can have very different prices. These are the factors that actually drive the cost of a website, web app or mobile app.",
    introduction: [
      "\"How much does custom software development cost?\" is the question we hear most, whether it's for a website, a mobile app or a business system. The honest answer is that it depends, so here is exactly what it depends on, to help you plan your budget and compare quotes fairly.",
    ],
    content: [
      { type: "heading", level: 2, id: "main-factors", text: "The main cost factors" },
      {
        type: "list",
        items: [
          "Type of project: a business website, an online store, a web application and a mobile app are very different amounts of work.",
          "Number of features: every login, payment, booking, dashboard or integration adds design, development and testing time.",
          "Custom design vs template: a custom design takes longer but fits your brand and goals.",
          "Platforms: web only, or Android and iOS apps as well.",
          "Integrations: payment gateways, SMS, WhatsApp, accounting or other systems.",
          "Content: whether you provide text and images, or need help creating them.",
        ],
      },
      { type: "heading", level: 2, id: "hidden-costs", text: "Costs people forget" },
      {
        type: "list",
        items: [
          "Domain and hosting, which renew every year.",
          "App store developer accounts for mobile apps.",
          "Paid plugins, APIs or third-party services.",
          "Maintenance, updates and security after launch.",
        ],
      },
      { type: "heading", level: 2, id: "reduce-cost", text: "How to keep costs under control" },
      {
        type: "list",
        ordered: true,
        items: [
          "Start with a smaller first version (MVP) that solves the main problem.",
          "Separate must-have features from nice-to-have ideas.",
          "Use WordPress or ready-made components where they genuinely fit.",
          "Build one cross-platform app (Flutter or React Native) instead of two native apps.",
        ],
      },
      {
        type: "callout",
        title: "Comparing quotes",
        text: "When comparing quotes, check that each one includes the same features, design work, testing, launch and support. A cheap quote often leaves these out.",
      },
      { type: "heading", level: 2, id: "get-a-quote", text: "Getting an accurate quote" },
      {
        type: "paragraph",
        text: "Write down what the website or app should do, who will use it, and a few examples you like. With that, any good studio can give you a realistic estimate. We provide ours free, usually within a few working days.",
      },
    ],
    categories: ["Planning"],
    tags: ["Website cost", "App cost", "Budget"],
    relatedServices: [
      { name: "Web Development", href: "/services/web-development" },
      { name: "Mobile App Development", href: "/services/mobile-app-development" },
    ],
    relatedArticleSlugs: ["how-to-choose-a-software-development-company", "custom-crm-vs-ready-made-crm"],
    seo: {
      title: "How Much Does Custom Software Development Cost?",
      description:
        "How much custom software, website and app development costs, and why: features, design, platforms, integrations, hidden costs and how to keep your budget under control.",
    },
  },
  {
    title: "How to Choose a Software Development Company: 8 Questions to Ask",
    slug: "how-to-choose-a-software-development-company",
    status: "published",
    author: team,
    review,
    publishedAt: "2026-12-15",
    updatedAt: null,
    featuredImage: {
      src: "/images/photos/team-discussion.jpg",
      alt: "Team discussing a project around a table",
      width: 1600,
      height: 1067,
    },
    excerpt:
      "Picking the wrong development partner is expensive. Ask these eight questions before you sign anything.",
    introduction: [
      "Hiring a software company is a big decision. A good partner saves you months and money; a bad one leaves you with half-finished software you can't maintain. These are the questions we would ask if we were in your position.",
    ],
    content: [
      { type: "heading", level: 2, id: "questions", text: "Eight questions to ask" },
      {
        type: "list",
        ordered: true,
        items: [
          "Have you built something similar? Ask to see or hear about comparable work, even if client names are confidential.",
          "Who will actually work on my project? Make sure you know who the developers and designers are, not just the salesperson.",
          "How will I see progress? Look for regular demos and a shared task board, not silence until the deadline.",
          "What exactly is included in the price? Design, testing, launch, app store publishing and support should be clearly listed.",
          "Who owns the code? You should own the source code, designs and accounts once the work is paid for.",
          "What happens after launch? Ask about bug fixes, maintenance plans and response times.",
          "How do you handle changes? New ideas always come up; a good company has a clear, fair process for them.",
          "Will you sign an NDA? If your idea is sensitive, this should be a simple yes.",
        ],
      },
      { type: "heading", level: 2, id: "red-flags", text: "Red flags to watch for" },
      {
        type: "list",
        items: [
          "A fixed price before they have asked any real questions about your project.",
          "No written scope, only a verbal promise.",
          "Reluctance to give you access to the code or hosting.",
          "Very slow replies before you have even signed.",
        ],
      },
      {
        type: "callout",
        title: "Our answers",
        text: "At Codevera: you talk directly to the team building your product, see a demo every week, own 100% of your code and accounts, and we are happy to sign an NDA before you share your idea.",
      },
    ],
    categories: ["Planning"],
    tags: ["Hiring", "Software outsourcing", "Tips"],
    relatedServices: [
      { name: "Custom Software Development", href: "/services/custom-software-development" },
      { name: "Web Development", href: "/services/web-development" },
    ],
    relatedArticleSlugs: ["how-to-outsource-software-development", "what-affects-the-cost-of-a-website-or-app"],
    seo: {
      title: "How to Choose a Software Development Company: 8 Questions",
      description:
        "Eight questions to ask before hiring a software development company, plus the red flags that warn you about the wrong partner.",
    },
  },
];

export const editorialTopics = [] as const satisfies readonly EditorialTopic[];
