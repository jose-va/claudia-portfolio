import type { Metadata } from "next";

import { ProjectGrid } from "@/components/project-grid";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getProjects, toProjectCards } from "@/lib/projects";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Proyectos",
  description: "Proyectos y series fotográficas de Claudia Linghao.",
};

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <>
      <SiteHeader active="/proyectos" />
      <main className="wrap flex flex-col gap-16 pt-[72px] pb-[clamp(72px,9vw,120px)]">
        <div className="grid items-end gap-6 lg:grid-cols-[1fr_1.7fr] lg:gap-12">
          <h1 className="font-display text-[clamp(52px,8vw,120px)] leading-[0.9] font-extrabold tracking-[-0.05em] text-cobalt">
            Proyectos
          </h1>
          <p className="max-w-[620px] text-lg leading-relaxed text-body">
            Series y proyectos fotográficos, en analógico y en digital. Cada proyecto se actualiza automáticamente
            desde el archivo.
          </p>
        </div>
        <ProjectGrid projects={toProjectCards(projects)} title="Todos los proyectos" />
      </main>
      <SiteFooter />
    </>
  );
}
