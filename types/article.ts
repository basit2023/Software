export type ArticleStatus = "draft" | "review" | "published";

export type ArticleAuthor = Readonly<{
  name: string;
  role?: string;
  profileHref?: string;
}>;

export type ArticleReview = Readonly<{
  reviewedBy: string;
  reviewedAt: string;
}>;

export type ArticleImage = Readonly<{
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
}>;

export type ArticleContentBlock =
  | Readonly<{
      type: "heading";
      level: 2 | 3;
      id: string;
      text: string;
    }>
  | Readonly<{
      type: "paragraph";
      text: string;
    }>
  | Readonly<{
      type: "list";
      ordered?: boolean;
      items: readonly string[];
    }>
  | Readonly<{
      type: "image";
      image: ArticleImage;
    }>
  | Readonly<{
      type: "callout";
      title: string;
      text: string;
    }>;

export type ArticleRelatedService = Readonly<{
  name: string;
  href: `/services/${string}`;
}>;

export type Article = Readonly<{
  title: string;
  slug: string;
  status: ArticleStatus;
  author: ArticleAuthor;
  review: ArticleReview | null;
  publishedAt: string | null;
  updatedAt: string | null;
  featuredImage: ArticleImage;
  excerpt: string;
  introduction: readonly string[];
  content: readonly ArticleContentBlock[];
  categories: readonly string[];
  tags: readonly string[];
  relatedServices: readonly ArticleRelatedService[];
  relatedArticleSlugs: readonly string[];
  seo: Readonly<{
    title: string;
    description: string;
  }>;
}>;

export type PublishedArticle = Article &
  Readonly<{
    status: "published";
    publishedAt: string;
    review: ArticleReview;
  }>;

export type EditorialTopic = Readonly<{
  title: string;
  searchIntent: string;
  relatedService: string;
}>;
