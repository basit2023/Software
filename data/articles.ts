import type { Article, EditorialTopic } from "@/types/article";

/**
 * Local content adapter for the blog. Keep drafts here or replace this source
 * in lib/articles.ts with a CMS adapter. Only reviewed records explicitly set
 * to `published` with a named, dated human review can become public routes.
 */
export const articles: readonly Article[] = [];

export const editorialTopics = [
  {
    title: "How Much Does Custom Software Development Cost?",
    searchIntent: "Help buyers understand the factors behind responsible software estimates.",
    relatedService: "Custom Software Development",
  },
  {
    title: "How Much Does a Mobile App Cost?",
    searchIntent: "Explain how platform scope, features, integrations, and release needs affect cost.",
    relatedService: "Mobile App Development",
  },
  {
    title: "Next.js vs React: What Is the Difference?",
    searchIntent: "Clarify the relationship between a React framework and the React library.",
    relatedService: "Web Development",
  },
  {
    title: "How to Build a SaaS Application",
    searchIntent: "Give product owners a practical view of SaaS planning, tenancy, billing, and delivery.",
    relatedService: "SaaS Development",
  },
  {
    title: "Custom ERP vs Ready-Made ERP",
    searchIntent: "Help operational teams compare ownership, fit, integration, and maintenance tradeoffs.",
    relatedService: "ERP Development",
  },
  {
    title: "How AI Automation Can Help Businesses",
    searchIntent: "Evaluate useful automation cases, risks, data needs, and review responsibilities.",
    relatedService: "AI Development",
  },
  {
    title: "How to Choose a Software Development Company",
    searchIntent: "Give buyers concrete criteria for assessing process, ownership, evidence, and fit.",
    relatedService: "Custom Software Development",
  },
  {
    title: "MERN Stack Development Guide",
    searchIntent: "Explain where the stack fits and when different architecture choices may be stronger.",
    relatedService: "Web Development",
  },
] as const satisfies readonly EditorialTopic[];
