import { getServiceBySlug } from "@/data/services";
import type { CompleteServicePageData } from "@/types/service";

const service = getServiceBySlug("web-development");

if (!service) {
  throw new Error("The web development service configuration is missing.");
}

export const webDevelopmentPage: CompleteServicePageData = {
  service,
  h1: "Websites and web apps that bring you customers",
  metaTitle: "Web Application Development Services & Websites",
  canonicalPath: "/services/web-development",
  introduction: [
    "For many customers, your website is the first thing they see of your business. It needs to load fast, look professional on every phone, explain clearly what you offer and make it easy to get in touch or buy.",
    "Our web application development services cover everything from business websites and online stores to portals, dashboards and full web applications. Every project is designed around your customers, built for speed and search, and handed over so your team can update it without calling a developer.",
  ],
  problems: [
    {
      title: "Slow pages",
      description:
        "Every extra second of loading time costs visitors, especially on mobile data. Many sites are slowed down by heavy images, themes and plugins.",
    },
    {
      title: "Visitors don't know what to do next",
      description:
        "Unclear menus, vague headlines and hidden contact buttons mean people leave without calling, messaging or buying.",
    },
    {
      title: "Invisible on Google",
      description:
        "Without the right page structure, speed and content, your site won't show up when customers search for what you offer.",
    },
    {
      title: "Hard to update",
      description:
        "If every small change needs a developer, your website quickly becomes outdated, and fixing it gets more expensive over time.",
    },
  ],
  builds: [
    {
      title: "Business websites",
      description:
        "Professional company and service websites that explain what you do and turn visitors into enquiries.",
    },
    {
      title: "eCommerce stores",
      description:
        "Ecommerce development for online shops: product catalogues, cart, checkout and payment gateways, on WooCommerce, Shopify or custom builds.",
    },
    {
      title: "Web applications",
      description:
        "Dashboards, booking systems, CRMs and internal tools that your team logs into every day.",
    },
    {
      title: "Portals",
      description:
        "Job portals, news websites, customer and partner portals with accounts, search and admin panels.",
    },
    {
      title: "Online tools & SaaS",
      description:
        "Web tools such as file converters and calculators, and subscription products with sign-up and billing.",
    },
    {
      title: "Redesigns & speed fixes",
      description:
        "Modernise an existing site, make it faster and mobile-friendly, and fix what is stopping it from converting.",
    },
  ],
  included: [
    {
      title: "Planning",
      description:
        "We agree the pages, features and goals of the site, and what you want visitors to do.",
    },
    {
      title: "Design",
      description:
        "A custom design for desktop and mobile, shown to you as a clickable preview before development.",
    },
    {
      title: "Development",
      description:
        "Clean, fast code or a well-built WordPress site, depending on what suits your project best.",
    },
    {
      title: "Content management",
      description:
        "An easy admin panel so you can edit pages, blog posts and products yourself.",
    },
    {
      title: "SEO & speed",
      description:
        "Page titles, descriptions, structured data, sitemaps and image optimisation set up properly from day one.",
    },
    {
      title: "Launch & support",
      description:
        "Domain, hosting, SSL, analytics and contact forms set up, plus support after launch.",
    },
  ],
  technologies: [
    {
      title: "React & Next.js",
      description:
        "For fast, modern websites and web apps that load quickly and rank well in search.",
    },
    {
      title: "Laravel / PHP",
      description:
        "A proven choice for business applications, admin panels and portals.",
    },
    {
      title: "Node.js",
      description:
        "For APIs, real-time features and backends that power web and mobile apps.",
    },
    {
      title: "WordPress & WooCommerce",
      description:
        "Ideal for content-rich websites and online stores that owners manage themselves.",
    },
    {
      title: "Tailwind CSS",
      description:
        "Consistent, responsive design that looks right on every screen size.",
    },
    {
      title: "Cloud hosting",
      description:
        "Vercel, AWS, DigitalOcean or managed WordPress hosting, chosen to fit your traffic and budget.",
    },
  ],
  businessReasons: [
    {
      title: "More enquiries and sales",
      description:
        "Clear messaging and visible calls to action, such as WhatsApp, call and quote buttons, turn more visitors into customers.",
    },
    {
      title: "Found on Google",
      description:
        "A fast, well-structured site gives you a strong base for ranking in search results over time.",
    },
    {
      title: "Credibility",
      description:
        "A professional site builds trust before a customer ever speaks to you.",
    },
    {
      title: "You own it",
      description:
        "Your domain, your code and your content, with no lock-in to us or to any single platform.",
    },
  ],
  portfolio: [],
  faqs: [
    {
      question: "How much does a website cost?",
      answer:
        "It depends on the number of pages, features and design work. A business website costs much less than a custom web application. Send us your requirements and we will give you a clear, free estimate.",
    },
    {
      question: "How long does it take to build a website?",
      answer:
        "A business website usually takes 2–4 weeks once we have your content. Online stores and web applications take longer; your proposal includes a timeline with milestones.",
    },
    {
      question: "Should I use WordPress or a custom-built website?",
      answer:
        "WordPress is great for content-driven sites and online stores you want to manage yourself. A custom build is better for web applications, portals and sites that need maximum speed or unique features. We'll recommend what fits.",
    },
    {
      question: "Can you redesign my existing website?",
      answer:
        "Yes. We review your current site, keep what works, and redesign or rebuild the rest. We also make sure your existing Google rankings are protected during the move.",
    },
    {
      question: "Will my website be SEO-friendly?",
      answer:
        "Yes. Every site includes on-page SEO basics: clean URLs, page titles and descriptions, structured data, a sitemap, fast loading and mobile-friendly design.",
    },
    {
      question: "Do you provide support after launch?",
      answer:
        "Yes. We offer support and maintenance plans covering updates, backups, security, small changes and help whenever you need it.",
    },
  ],
};
