import type { MetadataRoute } from "next";

import { getProjects } from "@/lib/projects";
import { site } from "@/lib/site";

export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await getProjects();
  const routes = ["", "/proyectos", "/archivo", "/sobre-mi", "/contacto"];

  return [
    ...routes.map((route) => ({ url: `${site.url}${route}`, lastModified: new Date() })),
    ...projects.map((p) => ({ url: `${site.url}/proyectos/${p.slug}`, lastModified: new Date() })),
  ];
}
