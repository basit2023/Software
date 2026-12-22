/**
 * Simple scripted assistant for the "Chat with us" widget.
 *
 * It answers common questions from a fixed list (no AI, no API cost, no made-up
 * answers) and hands the visitor over to the team for anything else. Edit the
 * answers below to change what the assistant says.
 */

export type ChatLink = Readonly<{ label: string; href: string }>;

export type BotReply = Readonly<{
  text: string;
  links?: readonly ChatLink[];
  /** Quick replies shown under the answer. */
  suggestions: readonly string[];
  /** Show the "talk to the team" options straight away. */
  handoff?: boolean;
}>;

type Intent = Readonly<{
  /** Lowercase words or phrases that point to this intent. */
  keywords: readonly string[];
  reply: (context: ChatContext) => BotReply;
}>;

export type ChatContext = Readonly<{
  companyName: string;
  responseTime: string;
}>;

/** Quick replies offered when the chat opens. */
export const starterSuggestions = [
  "What do you build?",
  "How much does it cost?",
  "How long does it take?",
  "How do we get started?",
  "Talk to a person",
] as const;

const TALK = "Talk to a person";

const intents: readonly Intent[] = [
  {
    keywords: ["talk to a person", "human", "real person", "agent", "contact", "call", "phone", "whatsapp", "email", "speak", "talk to", "reach you", "meeting"],
    reply: ({ responseTime }) => ({
      text: `Sure. Choose how you'd like to reach the team below. We usually reply ${responseTime}.`,
      suggestions: [],
      handoff: true,
    }),
  },
  {
    keywords: ["price", "pricing", "cost", "how much", "budget", "rate", "charge", "fee", "expensive", "cheap", "quote", "estimate"],
    reply: () => ({
      text: "It depends on what you need. A business website costs much less than a custom web or mobile app, because every feature (logins, payments, dashboards, integrations) adds work. Tell us a little about your idea and we'll send a free estimate, usually with a couple of options to fit your budget.",
      links: [{ label: "Get a free quote", href: "/quote" }],
      suggestions: ["How long does it take?", "Can I start small?", TALK],
    }),
  },
  {
    keywords: ["start small", "mvp", "first version", "smaller", "phase"],
    reply: () => ({
      text: "Yes, and we usually recommend it. We help you pick the features you need for a first version, launch that, then add more once real users are on it. It keeps the cost down and you learn what people actually want.",
      suggestions: ["How much does it cost?", "How do we get started?", TALK],
    }),
  },
  {
    keywords: ["how long", "timeline", "time", "weeks", "months", "deadline", "fast", "quick", "when can", "duration"],
    reply: () => ({
      text: "Roughly: a business website takes 2–4 weeks, a first version of a web or mobile app 6–12 weeks, and bigger systems are built in phases. You get a timeline with milestones before any work starts.",
      suggestions: ["How much does it cost?", "How do we get started?", TALK],
    }),
  },
  {
    keywords: ["get started", "start", "begin", "process", "how do you work", "how does it work", "steps", "next step", "work with you"],
    reply: () => ({
      text: "It's simple: 1) send us a few lines about your idea, 2) we have a free 30-minute call to understand what you need, 3) you get a written proposal with scope, timeline and price, usually within 2–3 working days. After that we design, build and show you progress every week.",
      links: [{ label: "See our process", href: "/process" }],
      suggestions: ["How much does it cost?", "Will I own the code?", TALK],
    }),
  },
  {
    keywords: ["own", "ownership", "source code", "code", "nda", "confidential", "idea safe", "copyright"],
    reply: () => ({
      text: "Yes, you own 100% of the source code, designs and accounts once the project is paid for. We're also happy to sign an NDA before you share your idea.",
      suggestions: ["How do we get started?", "Do you offer support?", TALK],
    }),
  },
  {
    keywords: ["support", "maintenance", "after launch", "bug", "fix", "update", "hosting", "server", "backup"],
    reply: () => ({
      text: "We don't disappear after launch. Every project includes a support period, and we offer monthly maintenance plans for updates, backups, security and new features. We can also take over hosting for an app you already have.",
      suggestions: ["How much does it cost?", "Can you fix my existing site?", TALK],
    }),
  },
  {
    keywords: ["existing", "existing site", "existing app", "redesign", "take over", "improve", "slow", "my website", "my app", "old site", "rebuild"],
    reply: () => ({
      text: "Yes. We often take over, fix, speed up or extend existing websites and apps. We start with a quick review and tell you honestly whether it's better to improve it or rebuild.",
      suggestions: ["How much does it cost?", TALK],
    }),
  },
  {
    keywords: ["website", "web site", "wordpress", "woocommerce", "shopify", "store", "shop", "ecommerce", "e-commerce", "landing page", "web app"],
    reply: () => ({
      text: "We build business websites, online stores (WooCommerce, Shopify or custom) and full web apps like portals and dashboards. Every site is fast, works well on phones, is set up for Google, and comes with an easy admin panel so you can update it yourself.",
      links: [{ label: "Web development", href: "/services/web-development" }],
      suggestions: ["How much does it cost?", "How long does it take?", TALK],
    }),
  },
  {
    keywords: ["mobile", "android", "ios", "iphone", "app store", "play store", "flutter", "react native", "app"],
    reply: () => ({
      text: "We build Android and iOS apps, usually from one shared codebase with Flutter or React Native, which saves time and money. We handle the design, the backend and admin panel, testing on real phones, and publishing to Google Play and the App Store.",
      links: [{ label: "Mobile app development", href: "/services/mobile-app-development" }],
      suggestions: ["How much does it cost?", "How long does it take?", TALK],
    }),
  },
  {
    keywords: ["crm", "erp", "hrm", "hr system", "inventory", "leads", "sales team", "payroll", "attendance", "business software", "custom software", "management system"],
    reply: () => ({
      text: "That's a big part of what we do. We've built a sales CRM with automatic lead distribution, an HR system, and other business software built around how a team actually works. We usually start with the most important module and add more over time.",
      links: [
        { label: "CRM development", href: "/services/crm-development" },
        { label: "See our work", href: "/portfolio" },
      ],
      suggestions: ["How much does it cost?", "Can I start small?", TALK],
    }),
  },
  {
    keywords: ["ai", "artificial intelligence", "chatbot", "gpt", "openai", "automation", "automate", "machine learning"],
    reply: () => ({
      text: "We add practical AI to websites and business systems: chatbots that answer customer questions, reading invoices and documents, smart search and automated summaries. We start with one clear job, test it on your real data, then connect it to your systems.",
      links: [{ label: "AI development", href: "/services/ai-development" }],
      suggestions: ["How much does it cost?", TALK],
    }),
  },
  {
    keywords: ["portfolio", "examples", "previous work", "case study", "projects", "your work", "clients", "done before"],
    reply: () => ({
      text: "We've built a sales CRM, an HR management system, a news website and app, a job portal, an online file converter and many WordPress sites. Client names stay private under NDA, but you can see the work here.",
      links: [{ label: "View our portfolio", href: "/portfolio" }],
      suggestions: ["What do you build?", TALK],
    }),
  },
  {
    keywords: ["technology", "tech stack", "stack", "react", "next.js", "nextjs", "laravel", "php", "node", "python", "language", "framework"],
    reply: () => ({
      text: "We use proven, popular technology so your product is easy to maintain and hire for later: React and Next.js, Laravel, Node.js and Python on the server, Flutter and React Native for apps, and AWS or Vercel for hosting. We pick what fits your project.",
      links: [{ label: "Technologies we use", href: "/technologies" }],
      suggestions: ["What do you build?", TALK],
    }),
  },
  {
    keywords: ["where", "located", "location", "country", "pakistan", "international", "abroad", "remote", "timezone", "time zone", "usa", "uk"],
    reply: () => ({
      text: "We work remotely with clients in different countries and timezones. You get regular calls, a shared task board and weekly demos, so it feels like working with a local team.",
      suggestions: ["How do we get started?", TALK],
    }),
  },
  {
    keywords: ["what do you build", "services", "service", "what do you do", "offer", "build", "develop", "make"],
    reply: () => ({
      text: "We build websites and web apps, Android and iOS apps, custom business software (CRM, ERP, HR systems), SaaS products and AI features. We also do UI/UX design and cloud hosting. What are you planning?",
      links: [{ label: "All services", href: "/services" }],
      suggestions: ["A website", "A mobile app", "Business software (CRM / ERP)", "How much does it cost?"],
    }),
  },
  {
    keywords: ["thanks", "thank you", "thx", "great", "ok", "okay", "cool", "perfect"],
    reply: () => ({
      text: "You're welcome! If you'd like to go ahead, the team can give you a proper answer and a free estimate.",
      suggestions: [],
      handoff: true,
    }),
  },
  {
    keywords: ["hi", "hello", "hey", "salam", "assalam", "aoa", "good morning", "good evening"],
    reply: ({ companyName }) => ({
      text: `Hi! 👋 I'm the ${companyName} assistant. Ask me about our services, prices, timelines or how we work.`,
      suggestions: starterSuggestions,
    }),
  },
];

export function greeting({ companyName }: ChatContext): BotReply {
  return {
    text: `Hi! 👋 I'm the ${companyName} assistant. I can answer quick questions about our services, prices and timelines, or put you in touch with the team.`,
    suggestions: starterSuggestions,
  };
}

function normalize(value: string): string {
  return ` ${value.toLowerCase().replace(/[^a-z0-9.+\-\s]/g, " ").replace(/\s+/g, " ").trim()} `;
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** Picks the best-matching answer, or hands over to the team. */
export function answer(question: string, context: ChatContext): BotReply {
  const text = normalize(question);
  let best: { intent: Intent; score: number } | null = null;

  for (const intent of intents) {
    let score = 0;
    for (const keyword of intent.keywords) {
      // Whole-word match, so "ai" does not match "email".
      if (new RegExp(`(^|\\s)${escapeRegExp(keyword)}(\\s|$)`).test(text)) {
        // Longer phrases are a stronger signal than single words.
        score += keyword.includes(" ") ? 3 : 1;
      }
    }
    if (score > 0 && (!best || score > best.score)) best = { intent, score };
  }

  if (best) return best.intent.reply(context);

  return {
    text: "Good question. I'm not sure I can answer that one properly, but the team can. Send it to them below and they'll get back to you.",
    suggestions: [],
    handoff: true,
  };
}

/** Matches the quick replies that are not questions on their own. */
export function expandSuggestion(label: string): string {
  switch (label) {
    case "A website":
      return "website";
    case "A mobile app":
      return "mobile app";
    case "Business software (CRM / ERP)":
      return "crm erp business software";
    default:
      return label;
  }
}
