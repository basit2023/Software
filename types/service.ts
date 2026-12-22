export type ServiceFAQ = Readonly<{
  question: string;
  answer: string;
}>;

export type ServicePageData = Readonly<{
  slug: string;
  name: string;
  /** Page title for Google, without the "| Codevera" suffix. */
  seoTitle?: string;
  eyebrow: string;
  summary: string;
  seoDescription: string;
  problem: Readonly<{
    title: string;
    description: string;
  }>;
  solution: Readonly<{
    title: string;
    description: string;
  }>;
  included: readonly string[];
  features: readonly string[];
  technologies: readonly string[];
  faqs: readonly ServiceFAQ[];
}>;

export type ServiceContentItem = Readonly<{
  title: string;
  description: string;
}>;

export type ServicePortfolioItem = Readonly<{
  title: string;
  summary: string;
  href: string;
}>;

export type CompleteServicePageData = Readonly<{
  service: ServicePageData;
  h1: string;
  metaTitle: string;
  canonicalPath: string;
  introduction: readonly string[];
  problems: readonly ServiceContentItem[];
  builds: readonly ServiceContentItem[];
  included: readonly ServiceContentItem[];
  technologies: readonly ServiceContentItem[];
  businessReasons: readonly ServiceContentItem[];
  portfolio: readonly ServicePortfolioItem[];
  faqs: readonly ServiceFAQ[];
}>;
