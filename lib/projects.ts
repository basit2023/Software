import { projects } from "@/data/projects";
import type { Project } from "@/types/project";

/**
 * Repository boundary for portfolio content. Replace this module's local data
 * access with a CMS or database adapter without changing page components.
 */
export async function getPublishedProjects(): Promise<readonly Project[]> {
  return projects.filter((project) => project.status === "published");
}

export async function getProjectBySlug(slug: string): Promise<Project | undefined> {
  const project = projects.find((item) => item.slug === slug);
  return project?.status === "published" ? project : undefined;
}
