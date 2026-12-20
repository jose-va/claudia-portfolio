/** Una foto de Cloudinary, ya normalizada y lista para enviarse a componentes cliente. */
export type Photo = {
  id: string;
  publicId: string;
  /** URL segura original (secure_url); el loader añade f_auto, q_auto y el ancho. */
  url: string;
  width: number;
  height: number;
  /** Texto alternativo: context "alt" en Cloudinary, si existe. */
  alt: string;
  /** Pie de foto: context "caption" en Cloudinary, si existe. */
  caption?: string;
  tags: string[];
  createdAt: string;
};

export type Project = {
  slug: string;
  tag: string;
  title: string;
  format?: string;
  description?: string;
  seoTitle?: string;
  seoDescription?: string;
  order: number;
  photos: Photo[];
  cover: Photo | null;
};

/** Versión ligera de un proyecto para las tarjetas y la lista. */
export type ProjectCard = {
  slug: string;
  title: string;
  format?: string;
  count: number;
  cover: Photo | null;
  gradient: string;
};
