import Image from "next/image";
import Link from "next/link";

import { ContactFooter } from "@/components/contact-footer";
import { EmptyGallery } from "@/components/empty-gallery";
import { Hero } from "@/components/hero";
import { MasonryGallery } from "@/components/masonry-gallery";
import { ProjectGrid } from "@/components/project-grid";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cloudinaryConfig, getFirstPhotoByTag, getPhotosByTag, isCloudinaryConfigured } from "@/lib/cloudinary";
import { getProjects, toProjectCards } from "@/lib/projects";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  absoluteTitle: `${site.name} — Fotógrafa y videógrafa en Jaén`,
  description:
    "Fotógrafa y videógrafa en Jaén, graduada en Comunicación Audiovisual por la UMA. Fotografía analógica en 35 mm, retrato digital, vídeo y edición.",
  path: "/",
});

// Se regenera en segundo plano como máximo cada 5 minutos (ver CLOUDINARY_REVALIDATE_SECONDS)
export const revalidate = 300;

const ARCHIVE_PREVIEW = 24;

const skills = [
  "Fotografía analógica",
  "Fotografía digital",
  "Cámara y vídeo",
  "Edición foto y vídeo",
  "Collage y montaje",
  "Series fotográficas",
];

export default async function HomePage() {
  const [hero, portrait, projects, archive] = await Promise.all([
    getFirstPhotoByTag(cloudinaryConfig.heroTag),
    getFirstPhotoByTag(cloudinaryConfig.portraitTag),
    getProjects(),
    getPhotosByTag(cloudinaryConfig.portfolioTag),
  ]);

  return (
    <>
      <Hero photo={hero} />

      <main>
        {/* Enfoque */}
        <section className="wrap py-[clamp(72px,9vw,120px)]">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.7fr]">
            <p className="text-[13px] font-semibold text-cobalt">Enfoque</p>
            <div className="flex flex-col gap-12">
              <h2 className="font-display text-[clamp(30px,4vw,52px)] leading-[1.08] font-bold tracking-[-0.035em] text-cobalt">
                Imágenes que cuentan historias: fotografía analógica y digital, retrato y narrativa audiovisual.
              </h2>
              <dl className="grid gap-6 text-sm leading-normal sm:grid-cols-3">
                <Fact title="Comunicación Audiovisual" detail="Universidad de Málaga, 2025" />
                <Fact title="Fotógrafa y videógrafa" detail="Desde 2016" />
                <Fact title="Operadora de cámara" detail="Comutopía RTV, 2023" />
              </dl>
            </div>
          </div>
        </section>

        {/* Proyectos */}
        <section id="proyectos" className="wrap scroll-mt-6 pb-[clamp(72px,9vw,120px)]">
          <ProjectGrid projects={toProjectCards(projects)} title="Proyectos seleccionados" />
        </section>

        {/* Archivo: todas las fotos con la etiqueta del portfolio */}
        <section className="bg-white/45 py-[clamp(72px,8vw,110px)]">
          <div className="wrap flex flex-col gap-10">
            <div className="grid items-end gap-6 lg:grid-cols-[1fr_1.7fr] lg:gap-12">
              <div className="flex flex-col gap-3.5">
                <Badge variant="live">
                  <span aria-hidden="true" className="size-2 rounded-full bg-cyan" />
                  Sincronizado con Cloudinary
                </Badge>
                <h2 className="font-display text-[30px] font-semibold tracking-[-0.025em]">Archivo</h2>
              </div>
              <p className="max-w-[560px] text-base leading-relaxed text-body">
                Todas las fotografías del archivo, de la más reciente a la más antigua. Pulsa cualquiera para verla a
                pantalla completa.
              </p>
            </div>

            {archive.length > 0 ? (
              <MasonryGallery
                photos={archive.slice(0, ARCHIVE_PREVIEW)}
                label="Archivo"
                className="columns-2 gap-3.5 md:columns-3 lg:columns-4"
                sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
              />
            ) : (
              <EmptyGallery tag={cloudinaryConfig.portfolioTag} configured={isCloudinaryConfigured} />
            )}

            {archive.length > 0 && (
              <Button asChild variant="ink" size="pill" className="self-center">
                <Link href="/archivo">
                  Ver todo el archivo{archive.length > ARCHIVE_PREVIEW ? ` (${archive.length})` : ""}{" "}
                  <span aria-hidden="true">→</span>
                </Link>
              </Button>
            )}
          </div>
        </section>

        {/* Sobre mí */}
        <section className="wrap py-[clamp(72px,9vw,120px)]">
          <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.7fr]">
            <Portrait photo={portrait} />
            <div className="flex flex-col gap-7">
              <p className="text-[13px] font-semibold text-cobalt">Sobre mí</p>
              <h2 className="font-display text-[clamp(30px,4vw,52px)] leading-[1.08] font-bold tracking-[-0.035em] text-cobalt">
                Mirada analógica, oficio audiovisual.
              </h2>
              <p className="max-w-[620px] text-[17px] leading-[1.65] text-body">
                Claudia Linghao Martínez González es fotógrafa y videógrafa en Jaén, graduada en Comunicación
                Audiovisual por la Universidad de Málaga (2025). Trabaja en fotografía analógica en película de 35 mm,
                retrato digital, grabación y edición de vídeo, y collages fotográficos desde 2016. Fue operadora de
                cámara en Comutopía RTV (Málaga, 2023).
              </p>
              <ul className="grid grid-cols-2 gap-2 text-center text-[13px] font-semibold md:grid-cols-3">
                {skills.map((skill) => (
                  <li key={skill} className="rounded-[14px] bg-white/60 px-3 py-6">
                    {skill}
                  </li>
                ))}
              </ul>
              <Link href="/sobre-mi" className="text-sm font-bold text-cobalt hover:opacity-70">
                Ver CV completo →
              </Link>
            </div>
          </div>
        </section>
      </main>

      <ContactFooter />
    </>
  );
}

function Fact({ title, detail }: { title: string; detail: string }) {
  return (
    <div className="border-t pt-3.5">
      <dt className="font-bold">{title}</dt>
      <dd className="mt-1 text-muted-foreground">{detail}</dd>
    </div>
  );
}

function Portrait({ photo }: { photo: Awaited<ReturnType<typeof getFirstPhotoByTag>> }) {
  return (
    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[20px] bg-linear-to-b from-[#dce6ff] to-[#b9cbf5]">
      {photo && (
        <Image
          src={photo.url}
          alt={photo.alt || "Retrato de Claudia Linghao"}
          fill
          sizes="(max-width: 1024px) 100vw, 40vw"
          className="object-cover"
        />
      )}
    </div>
  );
}
