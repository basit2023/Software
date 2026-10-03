import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectPageTemplate } from "@/components/portfolio/project-page-template";
import { companyConfig } from "@/config/company";
import { getProjectBySlug, getPublishedProjects } from "@/lib/projects";
import { createPageMetadata } from "@/lib/page-metadata";

type ProjectPageProps = Readonly<{
  params: Promise<{ slug: string }>;
}>;

export const dynamicParams = false;

export async function generateStaticParams() {
  const projects = await getPublishedProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    return {};
  }

  const path = `/portfolio/${project.slug}`;
  const image = companyConfig.siteUrl
    ? new URL(project.heroImage.src, `${companyConfig.siteUrl}/`).toString()
    : null;

  const baseMetadata = createPageMetadata({
    title: project.seo.title,
    description: project.seo.description,
    path,
  });

  return {
    ...baseMetadata,
    openGraph: {
      ...baseMetadata.openGraph,
      type: "article",
      ...(image
        ? {
            images: [
              {
                url: image,
                width: project.heroImage.width,
                height: project.heroImage.height,
                alt: project.heroImage.alt,
              },
            ],
          }
        : {}),
    },
    twitter: {
      ...baseMetadata.twitter,
      card: image ? "summary_large_image" : "summary",
      ...(image ? { images: [image] } : {}),
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return <ProjectPageTemplate project={project} />;
}
