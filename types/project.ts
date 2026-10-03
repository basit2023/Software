export type ProjectImage = Readonly<{
  src: string;
  alt: string;
  width: number;
  height: number;
}>;

export type ProjectContentItem = Readonly<{
  title: string;
  description: string;
}>;

export type RelatedService = Readonly<{
  name: string;
  href: string;
}>;

export type VerifiedProjectResult = Readonly<{
  label: string;
  value: string;
  context: string;
  verified: true;
}>;

export type Project = Readonly<{
  slug: string;
  status: "draft" | "published";
  title: string;
  projectType: "Client project" | "Internal project";
  clientName: string | null;
  clientPublishable: boolean;
  industry: string;
  shortDescription: string;
  overview: readonly string[];
  problem: string;
  requirements: readonly string[];
  solution: string;
  features: readonly ProjectContentItem[];
  technologies: readonly string[];
  process: readonly ProjectContentItem[];
  heroImage: ProjectImage;
  screenshots: readonly ProjectImage[];
  challenges: readonly ProjectContentItem[];
  results: readonly VerifiedProjectResult[];
  relatedServices: readonly RelatedService[];
  seo: Readonly<{
    title: string;
    description: string;
  }>;
}>;
