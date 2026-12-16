import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { EmptyGallery } from "@/components/empty-gallery";
import { MasonryGallery } from "@/components/masonry-gallery";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { isCloudinaryConfigured } from "@/lib/cloudinary";
import { getProject, getProjects } from "@/lib/projects";

export const revalidate = 300;
// Un proyecto nuevo en Cloudinary se genera la primera vez que alguien lo visita
export const dynamicParams = true;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.description ?? `${project.title}: proyecto fotográfico de Claudia Linghao.`,
    openGraph: project.cover
      ? { images: [{ url: project.cover.url, width: project.cover.width, height: project.cover.height }] }
      : undefined,
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const projects = await getProjects();
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const next = projects.length > 1 ? projects[(index + 1) % projects.length] : null;
  const count = project.photos.length;

  return (
    <>
      <SiteHeader active="/proyectos" />

      <main>
        <section className="wrap flex flex-col gap-10 py-[72px]">
          <Link href="/proyectos" className="text-[13px] font-semibold text-muted-foreground hover:opacity-70">
            ← Todos los proyectos
          </Link>
          <div className="grid items-end gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-12">
            <div className="flex flex-col gap-2.5">
              <span className="text-[13px] font-semibold text-cobalt">
                Proyecto {String(index + 1).padStart(2, "0")}
              </span>
              <h1 className="font-display text-[clamp(52px,8vw,120px)] leading-[0.9] font-extrabold tracking-[-0.05em] break-words text-cobalt">
                {project.title}
              </h1>
            </div>
            <div className="flex flex-col gap-7">
              {project.description && (
                <p className="max-w-[620px] text-lg leading-relaxed text-body">{project.description}</p>
              )}
              <dl className="grid grid-cols-2 gap-5 text-sm sm:grid-cols-3">
                {project.format && <Meta term="Formato" value={project.format} />}
                <Meta term="Fotografías" value={String(count)} />
                <Meta term="Etiqueta" value={project.tag} />
              </dl>
            </div>
          </div>
        </section>

        <section className="wrap pb-[clamp(72px,8vw,110px)]">
          {count > 0 ? (
            <MasonryGallery photos={project.photos} label={project.title} />
          ) : (
            <EmptyGallery tag={project.tag} configured={isCloudinaryConfigured} />
          )}
        </section>

        {next && (
          <section className="border-t">
            <Link
              href={`/proyectos/${next.slug}`}
              className="wrap group flex items-center justify-between gap-6 py-14"
            >
              <span className="flex flex-col gap-1.5">
                <span className="text-[13px] font-semibold text-muted-foreground">Siguiente proyecto</span>
                <span className="font-display text-[clamp(34px,5vw,72px)] font-bold tracking-[-0.045em] text-cobalt">
                  {next.title}
                </span>
              </span>
              <span
                aria-hidden="true"
                className="flex size-16 flex-none items-center justify-center rounded-full bg-cobalt text-2xl text-white transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
              >
                →
              </span>
            </Link>
          </section>
        )}
      </main>

      <SiteFooter />
    </>
  );
}

function Meta({ term, value }: { term: string; value: string }) {
  return (
    <div className="border-t pt-3">
      <dt className="text-xs text-muted-foreground">{term}</dt>
      <dd className="mt-1 font-bold break-words">{value}</dd>
    </div>
  );
}
