import type { MetadataRoute } from "next";

import { getProjects } from "@/lib/projects";
import { site } from "@/lib/site";
import type { Photo } from "@/lib/types";

export const revalidate = 300;

/** Fecha de la foto más reciente: un `lastmod` real en lugar de la hora del build. */
function latest(photos: Photo[]) {
  const times = photos.map((p) => Date.parse(p.createdAt)).filter(Number.isFinite);
  return times.length ? new Date(Math.max(...times)) : undefined;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await getProjects();
  const pages = ["", "/proyectos", "/archivo", "/sobre-mi", "/contacto"];

  return [
    ...pages.map((path) => ({ url: `${site.url}${path}` })),
    ...projects.map((p) => {
      const lastModified = latest(p.photos);
      return {
        url: `${site.url}/proyectos/${p.slug}`,
        ...(lastModified && { lastModified }),
        ...(p.photos.length > 0 && { images: p.photos.slice(0, 100).map((photo) => photo.url) }),
      };
    }),
  ];
}
