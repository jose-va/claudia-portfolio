import "server-only";

import { cache } from "react";

import { projectMeta } from "@/content/projects";
import { cloudinaryConfig, getPhotosByTag, getTagsWithPrefix, isCloudinaryConfigured } from "@/lib/cloudinary";
import type { Project, ProjectCard } from "@/lib/types";
import { gradientFor } from "@/lib/utils";

function humanize(slug: string) {
  const text = slug.replace(/[-_]+/g, " ").trim();
  return text.charAt(0).toUpperCase() + text.slice(1);
}

const loadProject = cache(async (slug: string): Promise<Project> => {
  const tag = `${cloudinaryConfig.projectPrefix}${slug}`;
  const meta = projectMeta[slug];
  const photos = await getPhotosByTag(tag);
  const cover = photos.find((p) => p.tags.includes("cover")) ?? photos[0] ?? null;

  return {
    slug,
    tag,
    title: meta?.title ?? humanize(slug),
    format: meta?.format,
    description: meta?.description,
    seoTitle: meta?.seoTitle,
    seoDescription: meta?.seoDescription,
    order: meta?.order ?? Number.MAX_SAFE_INTEGER,
    photos,
    cover,
  };
});

/**
 * Todos los proyectos: los que tienen etiqueta en Cloudinary más los definidos en
 * src/content/projects.ts. Con Cloudinary configurado se ocultan los que no tienen fotos.
 */
export const getProjects = cache(async (): Promise<Project[]> => {
  const prefix = cloudinaryConfig.projectPrefix;
  const tags = await getTagsWithPrefix(prefix);

  const slugs = new Set<string>([
    ...tags.map((t) => t.slice(prefix.length)).filter(Boolean),
    ...Object.keys(projectMeta),
  ]);

  const projects = await Promise.all([...slugs].map((slug) => loadProject(slug)));

  return projects
    .filter((p) => !isCloudinaryConfigured || p.photos.length > 0)
    .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title, "es"));
});

export const getProject = cache(async (slug: string): Promise<Project | null> => {
  const projects = await getProjects();
  return projects.find((p) => p.slug === slug) ?? null;
});

export function toProjectCards(projects: Project[]): ProjectCard[] {
  return projects.map((p, i) => ({
    slug: p.slug,
    title: p.title,
    format: p.format,
    count: p.photos.length,
    cover: p.cover,
    gradient: gradientFor(i),
  }));
}
