/**
 * URL pública del sitio, sin barra final.
 * Orden: NEXT_PUBLIC_SITE_URL → dominio de producción de Vercel → dominio definitivo.
 */
function siteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/+$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "https://claudialinghao.es";
}

export const site = {
  name: "Claudia Linghao",
  fullName: "Claudia Linghao Martínez González",
  role: "Fotógrafa y videógrafa",
  location: "Jaén, España",
  description:
    "Portfolio de Claudia Linghao, fotógrafa y videógrafa graduada en Comunicación Audiovisual: fotografía analógica y digital, retrato y narrativa audiovisual.",
  url: siteUrl(),
  instagram: { handle: "@claudialinghao", url: "https://instagram.com/claudialinghao" },
  phone: { display: "+34 678 11 91 52", href: "tel:+34678119152" },
  whatsapp: {
    href: `https://wa.me/34678119152?text=${encodeURIComponent("Hola Claudia, he visto tu portfolio y me gustaría hablar contigo sobre un proyecto.")}`,
  },
  cv: "/cv-claudia-linghao.pdf",
};

export const nav = [
  { href: "/proyectos", label: "Proyectos" },
  { href: "/sobre-mi", label: "Sobre mí" },
  { href: "/contacto", label: "Contacto" },
];
