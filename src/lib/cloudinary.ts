import "server-only";

import { cache } from "react";

import type { Photo } from "@/lib/types";

const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
const apiKey = process.env.CLOUDINARY_API_KEY;
const apiSecret = process.env.CLOUDINARY_API_SECRET;

export const cloudinaryConfig = {
  portfolioTag: process.env.CLOUDINARY_PORTFOLIO_TAG || "portfolio",
  projectPrefix: process.env.CLOUDINARY_PROJECT_TAG_PREFIX || "proyecto-",
  heroTag: process.env.CLOUDINARY_HERO_TAG || "portada",
  portraitTag: process.env.CLOUDINARY_PORTRAIT_TAG || "retrato",
  backgroundTag: process.env.CLOUDINARY_BACKGROUND_TAG || "fondo",
  footerTag: process.env.CLOUDINARY_FOOTER_TAG || "footer",
  revalidate: Number(process.env.CLOUDINARY_REVALIDATE_SECONDS) || 300,
};

export const isCloudinaryConfigured = Boolean(cloudName && apiKey && apiSecret);

/** Etiqueta de caché de Next.js común a todas las peticiones a Cloudinary. */
export const CLOUDINARY_CACHE_TAG = "cloudinary";

type CloudinaryResource = {
  asset_id?: string;
  public_id: string;
  width: number;
  height: number;
  created_at: string;
  secure_url: string;
  tags?: string[];
  context?: { custom?: Record<string, string> };
};

type ResourcesResponse = { resources: CloudinaryResource[]; next_cursor?: string };
type TagsResponse = { tags: string[]; next_cursor?: string };

/** GET a la Admin API de Cloudinary, con caché de Next.js (se refresca cada `revalidate` segundos). */
async function adminGet<T>(path: string, params: Record<string, string | undefined>): Promise<T> {
  const url = new URL(`https://api.cloudinary.com/v1_1/${cloudName}/${path}`);
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined) url.searchParams.set(key, value);
  }

  const res = await fetch(url, {
    headers: {
      Authorization: `Basic ${Buffer.from(`${apiKey}:${apiSecret}`).toString("base64")}`,
    },
    next: { revalidate: cloudinaryConfig.revalidate, tags: [CLOUDINARY_CACHE_TAG] },
  });

  if (!res.ok) {
    throw new Error(`Cloudinary respondió ${res.status} en ${path}: ${await res.text()}`);
  }
  return (await res.json()) as T;
}

function toPhoto(r: CloudinaryResource): Photo {
  const custom = r.context?.custom ?? {};
  return {
    id: r.asset_id ?? r.public_id,
    publicId: r.public_id,
    url: r.secure_url,
    width: r.width,
    height: r.height,
    alt: custom.alt ?? custom.caption ?? "",
    caption: custom.caption,
    tags: r.tags ?? [],
    createdAt: r.created_at,
  };
}

/**
 * Orden de las fotos: si tienen el contexto "order" (1, 2, 3…) en Cloudinary se respeta;
 * el resto va después, de la más reciente a la más antigua.
 */
function sortPhotos(resources: CloudinaryResource[]): CloudinaryResource[] {
  const orderOf = (r: CloudinaryResource) => {
    const raw = r.context?.custom?.order;
    const n = raw === undefined || raw === "" ? NaN : Number(raw);
    return Number.isFinite(n) ? n : Infinity;
  };
  return [...resources].sort((a, b) => {
    const oa = orderOf(a);
    const ob = orderOf(b);
    if (oa !== ob) return oa < ob ? -1 : 1;
    return b.created_at.localeCompare(a.created_at);
  });
}

/** Todas las imágenes con una etiqueta (pagina de 500 en 500). Si algo falla, devuelve [] y lo registra. */
export const getPhotosByTag = cache(async (tag: string): Promise<Photo[]> => {
  if (!isCloudinaryConfigured) return [];

  try {
    const all: CloudinaryResource[] = [];
    let cursor: string | undefined;
    do {
      const page = await adminGet<ResourcesResponse>(`resources/image/tags/${encodeURIComponent(tag)}`, {
        max_results: "500",
        tags: "true",
        context: "true",
        next_cursor: cursor,
      });
      all.push(...page.resources);
      cursor = page.next_cursor;
    } while (cursor);

    return sortPhotos(all).map(toPhoto);
  } catch (error) {
    console.error(`[cloudinary] No se pudieron cargar las fotos con la etiqueta "${tag}"`, error);
    return [];
  }
});

/** La foto más relevante con una etiqueta (portada, retrato…), o null. */
export const getFirstPhotoByTag = cache(async (tag: string): Promise<Photo | null> => {
  const photos = await getPhotosByTag(tag);
  return photos[0] ?? null;
});

/** Etiquetas de imagen que empiezan por un prefijo (p. ej. todas las "proyecto-…"). */
export const getTagsWithPrefix = cache(async (prefix: string): Promise<string[]> => {
  if (!isCloudinaryConfigured) return [];

  try {
    const all: string[] = [];
    let cursor: string | undefined;
    do {
      const page = await adminGet<TagsResponse>("tags/image", {
        prefix,
        max_results: "500",
        next_cursor: cursor,
      });
      all.push(...page.tags);
      cursor = page.next_cursor;
    } while (cursor);
    return all;
  } catch (error) {
    console.error(`[cloudinary] No se pudieron listar las etiquetas "${prefix}…"`, error);
    return [];
  }
});
