export type ContentCard = Readonly<{
  title: string;
  description: string;
}>;

export type ProcessStep = ContentCard &
  Readonly<{
    deliverable: string;
  }>;

export type TechnologyCategory = Readonly<{
  category: string;
  description: string;
  technologies: readonly string[];
}>;

export type TeamMember = Readonly<{
  name: string;
  role: string;
  biography: string;
  image?: Readonly<{
    src: string;
    alt: string;
  }>;
}>;

export type OpenPosition = Readonly<{
  title: string;
  location: string;
  engagement: string;
  summary: string;
}>;
