import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { cloudinaryConfig, getFirstPhotoByTag } from "@/lib/cloudinary";
import { breadcrumbSchema, jsonLd, pageMetadata, personId, websiteId } from "@/lib/seo";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

export const revalidate = 300;

export const metadata: Metadata = pageMetadata({
  title: "CV de fotógrafa y videógrafa",
  description:
    "Fotógrafa y videógrafa desde 2016 y operadora de cámara en Comutopía RTV (2023). Grado en Comunicación Audiovisual por la UMA. Descarga mi CV en PDF.",
  path: "/sobre-mi",
});

const profileSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      url: `${site.url}/sobre-mi`,
      name: `Sobre mí — ${site.name}`,
      inLanguage: "es",
      isPartOf: { "@id": websiteId },
      mainEntity: { "@id": personId },
    },
    breadcrumbSchema([
      { name: "Inicio", path: "/" },
      { name: "Sobre mí", path: "/sobre-mi" },
    ]),
  ],
};

const experience = [
  {
    period: "2016 — actualidad",
    title: "Fotógrafa y videógrafa",
    text: "Fotografía con cámaras analógicas automáticas y manuales, y foto y vídeo digital. Edición de fotografía y vídeo, collages y montajes, y proyectos y series fotográficas de temáticas diversas.",
  },
  {
    period: "Mar — May 2023",
    title: "Operadora de cámara · Comutopía RTV",
    text: "Radio Televisión de la Facultad de Ciencias de la Comunicación, Málaga. Grabación de imágenes y noticias, entrevistas y pódcasts, y edición de piezas, colas y reportajes.",
  },
  {
    period: "2020 — 2024",
    title: "Actriz",
    text: "Breves actuaciones en cortos, teasers, tráilers, reportajes y vídeos. Figurante en la película «Todos los nombres de Dios».",
  },
];

const education = [
  {
    period: "2025",
    title: "Grado en Comunicación Audiovisual",
    text: "Universidad de Málaga. Dirección, cámara, guion, fotografía, cine, televisión, radio, narrativa audiovisual e historia de la cinematografía.",
  },
  { period: "2020", title: "Bachillerato en Ciencias Sociales", text: "IES Santa Catalina de Alejandría, Jaén" },
  { period: "2012", title: "Grado Elemental de Música · Violín", text: "CPM Ramón Garay, Jaén" },
];

const skills = ["Comunicación", "Trabajo en equipo", "Adaptabilidad", "Resolución de problemas"];

const languages = [
  { name: "Español", level: "Nativo", strong: true },
  { name: "Inglés", level: "Avanzado", strong: true },
  { name: "Alemán", level: "Básico" },
  { name: "Francés", level: "Básico" },
  { name: "Italiano", level: "Básico" },
];

export default async function AboutPage() {
  const portrait = await getFirstPhotoByTag(cloudinaryConfig.portraitTag);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(profileSchema)} />
      <SiteHeader active="/sobre-mi" />

      <main>
        <section className="wrap pt-[72px] pb-[clamp(72px,8vw,100px)]">
          <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.7fr]">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[20px] bg-linear-to-b from-[#dce6ff] to-[#b9cbf5]">
              {portrait && (
                <Image
                  src={portrait.url}
                  alt={portrait.alt || "Retrato de Claudia Linghao"}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              )}
            </div>
            <div className="flex flex-col gap-7 pt-2">
              <p className="text-[13px] font-semibold text-cobalt">Sobre mí</p>
              <h1 className="font-display text-[clamp(44px,6.5vw,96px)] leading-[0.92] font-extrabold tracking-[-0.05em] text-cobalt">
                {site.fullName}
              </h1>
              <p className="max-w-[640px] text-lg leading-[1.65] text-body">
                Claudia Linghao Martínez González es fotógrafa, videógrafa y operadora de cámara en Jaén, graduada en
                Comunicación Audiovisual por la Universidad de Málaga (2025). Desde 2016 combina fotografía analógica en
                35 mm, fotografía digital, grabación y edición de vídeo, y montaje de collages.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button asChild size="pill">
                  <a href={site.cv} download>
                    Descargar CV (PDF) <span aria-hidden="true">↓</span>
                  </a>
                </Button>
                <Button asChild size="pill" variant="outline" className="shadow-none">
                  <Link href="/contacto">Contactar</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section className="wrap pb-[clamp(64px,7vw,90px)]">
          <SectionTitle>Experiencia</SectionTitle>
          <Timeline items={experience} />
        </section>

        <section className="bg-white/45 py-[clamp(64px,7vw,90px)]">
          <div className="wrap">
            <SectionTitle>Formación</SectionTitle>
            <Timeline items={education} borderClass="border-[#d3d7e8]" />
          </div>
        </section>

        <section className="wrap flex flex-col gap-14 pt-[clamp(64px,7vw,90px)] pb-[clamp(72px,8vw,110px)]">
          <div className="flex flex-col gap-5">
            <SectionTitle>Habilidades</SectionTitle>
            <ul className="grid grid-cols-2 gap-2 text-center text-sm font-semibold lg:grid-cols-4">
              {skills.map((skill) => (
                <li key={skill} className="rounded-[14px] bg-white/60 px-3 py-7">
                  {skill}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-5">
            <SectionTitle>Idiomas</SectionTitle>
            <dl className="grid grid-cols-2 gap-5 text-[15px] sm:grid-cols-3 lg:grid-cols-5">
              {languages.map((lang) => (
                <div
                  key={lang.name}
                  className={cn("pt-3", lang.strong ? "border-t-2 border-cobalt" : "border-t pt-[13px]")}
                >
                  <dt className="font-bold">{lang.name}</dt>
                  <dd className="mt-1 text-muted-foreground">{lang.level}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-6 font-display text-[30px] font-semibold tracking-[-0.025em]">
      {children}
    </h2>
  );
}

function Timeline({
  items,
  borderClass,
}: {
  items: { period: string; title: string; text: string }[];
  borderClass?: string;
}) {
  return (
    <ol className={cn("border-b", borderClass)}>
      {items.map((item) => (
        <li
          key={item.title}
          className={cn("grid gap-2 border-t py-7 sm:grid-cols-[200px_1fr] sm:gap-8", borderClass)}
        >
          <span className="text-sm font-semibold text-muted-foreground">{item.period}</span>
          <div>
            <h3 className="text-xl font-bold">{item.title}</h3>
            <p className="mt-2 max-w-[720px] text-[15px] leading-[1.65] text-body">{item.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
