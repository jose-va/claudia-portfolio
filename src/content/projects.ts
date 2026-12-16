/**
 * Datos opcionales de cada proyecto.
 *
 * Cómo funciona:
 *  - Un proyecto es una etiqueta de Cloudinary con el prefijo CLOUDINARY_PROJECT_TAG_PREFIX
 *    (por defecto "proyecto-"). Las fotos con la etiqueta "proyecto-analogico" forman
 *    la página /proyectos/analogico.
 *  - Si creas una etiqueta nueva en Cloudinary (p. ej. "proyecto-malaga"), el proyecto
 *    aparece solo, con un título generado a partir del slug ("Malaga").
 *  - Añádelo aquí si quieres darle un título con tildes, un formato, una descripción
 *    o cambiar su posición en la lista.
 *
 * Portada del proyecto: la foto con la etiqueta "cover" o, si no hay ninguna, la primera.
 */
export type ProjectMeta = {
  title: string;
  format?: string;
  description?: string;
  /** Posición en la lista (1, 2, 3…). Los proyectos sin orden van al final. */
  order?: number;
};

export const projectMeta: Record<string, ProjectMeta> = {
  analogico: { title: "Analógico", format: "Película 35 mm", order: 1 },
  retratos: { title: "Retratos", format: "Digital", order: 2 },
  collages: { title: "Collages y montajes", format: "Técnica mixta", order: 3 },
  series: { title: "Series", format: "Proyectos temáticos", order: 4 },
};
