import type { Metadata } from "next";

import { site } from "@/lib/site";

type OgImage = { url: string; width?: number; height?: number; alt?: string };

/** Campos de Open Graph comunes: `openGraph` no se fusiona entre layout y página, se sustituye entero. */
const baseOpenGraph = {
  type: "website",
  locale: "es_ES",
  siteName: site.name,
} as const;

/** Texto alternativo de la imagen por defecto (app/opengraph-image). */
export const defaultOgImageAlt = `${site.name} — ${site.role}. Fotografía analógica y digital, retrato y narrativa audiovisual.`;

/**
 * Imagen por defecto al compartir. Se declara explícitamente porque, cuando una página
 * define su propio `openGraph`, deja de heredar la imagen de app/opengraph-image.
 */
const defaultOgImages: OgImage[] = [{ url: "/opengraph-image", width: 1200, height: 630, alt: defaultOgImageAlt }];

/**
 * Metadatos de una página con canonical y Open Graph propios.
 * - `title` se completa con la plantilla del layout («Sobre mí — Claudia Linghao»).
 * - Sin `images`, se usa la imagen por defecto del sitio.
 */
export function pageMetadata({
  title,
  absoluteTitle,
  description,
  path,
  images,
}: {
  title?: string;
  absoluteTitle?: string;
  description: string;
  path: string;
  images?: OgImage[];
}): Metadata {
  const fullTitle = absoluteTitle ?? (title ? `${title} — ${site.name}` : `${site.name} — Fotografía y vídeo`);
  const ogImages = images?.length ? images : defaultOgImages;

  return {
    ...(absoluteTitle ? { title: { absolute: absoluteTitle } } : title && { title }),
    description,
    alternates: { canonical: path },
    openGraph: {
      ...baseOpenGraph,
      title: fullTitle,
      description,
      url: path,
      images: ogImages,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: ogImages.map((i) => i.url),
    },
  };
}

/** Serializa JSON-LD escapando `<` para evitar inyección de HTML. */
export function jsonLd(data: unknown) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}

export const personId = `${site.url}/#person`;
export const websiteId = `${site.url}/#website`;
export const serviceId = `${site.url}/#service`;

export const personSchema = {
  "@type": "Person",
  "@id": personId,
  name: site.fullName,
  alternateName: site.name,
  jobTitle: site.role,
  description: site.description,
  url: site.url,
  telephone: site.phone.href.replace("tel:", ""),
  sameAs: [site.instagram.url],
  workLocation: { "@type": "Place", name: site.location },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Universidad de Málaga" },
  knowsAbout: [
    "Fotografía analógica",
    "Fotografía analógica 35 mm",
    "Fotografía digital",
    "Retrato",
    "Vídeo",
    "Operadora de cámara",
    "Edición de vídeo",
    "Collage",
  ],
  knowsLanguage: ["es", "en"],
};

export const serviceSchema = {
  "@type": "Service",
  "@id": serviceId,
  name: "Fotografía y vídeo en Jaén",
  serviceType: [
    "Fotografía analógica 35 mm",
    "Fotografía digital y retrato",
    "Grabación y edición de vídeo",
    "Operadora de cámara",
  ],
  provider: { "@id": personId },
  areaServed: { "@type": "AdministrativeArea", name: "Jaén" },
  url: site.url,
};

export const websiteSchema = {
  "@type": "WebSite",
  "@id": websiteId,
  url: site.url,
  name: site.name,
  inLanguage: "es",
  publisher: { "@id": personId },
};

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${site.url}${item.path}`,
    })),
  };
}
