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
  seoTitle?: string;
  seoDescription?: string;
  /** Posición en la lista (1, 2, 3…). Los proyectos sin orden van al final. */
  order?: number;
};

export const projectMeta: Record<string, ProjectMeta> = {
  analogico: {
    title: "Analógico",
    format: "Película 35 mm",
    description:
      "Serie de fotografía analógica en película de 35 mm realizada por Claudia Linghao en Jaén desde 2016. Disparada con cámaras analógicas automáticas y manuales. El disparo en película limita cada toma a 36 fotogramas y conserva el grano, el rango dinámico y el color propios del soporte químico.",
    seoTitle: "Fotografía analógica en 35 mm",
    seoDescription:
      "Serie de fotografía analógica en película de 35 mm de Claudia Linghao, fotógrafa y videógrafa en Jaén. Fotos con cámaras analógicas automáticas y manuales.",
    order: 1,
  },
  retratos: { title: "Retratos", format: "Digital", order: 2 },
  collages: {
    title: "Collages y montajes",
    format: "Técnica mixta",
    description:
      "Collages y montajes fotográficos en técnica mixta creados por Claudia Linghao a partir de sus propias fotografías. Cada pieza combina fotografías propias mediante montaje y superposición en técnica mixta.",
    seoTitle: "Collage fotográfico artístico",
    seoDescription:
      "Collages y montajes fotográficos de Claudia Linghao en técnica mixta: piezas artísticas que combinan fotografías propias. Fotógrafa y videógrafa en Jaén.",
    order: 3,
  },
  series: { title: "Series", format: "Proyectos temáticos", order: 4 },
};
