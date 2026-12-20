import type { Metadata } from "next";
import { ArrowUpRight, FileText, Instagram, Phone } from "lucide-react";

import { WhatsAppIcon } from "@/components/brand-icons";
import { CopyButton } from "@/components/copy-button";
import { Grain } from "@/components/grain";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { breadcrumbSchema, jsonLd, pageMetadata, personId, websiteId } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Contacto: fotógrafa y videógrafa en Jaén",
  description:
    "Contacta con Claudia Linghao, fotógrafa y videógrafa en Jaén, por WhatsApp, teléfono o Instagram. Retrato, fotografía analógica y digital, vídeo y edición.",
  path: "/contacto",
});

const contactSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      url: `${site.url}/contacto`,
      name: `Contacto: fotógrafa y videógrafa en Jaén — ${site.name}`,
      inLanguage: "es",
      isPartOf: { "@id": websiteId },
      mainEntity: { "@id": personId },
    },
    breadcrumbSchema([
      { name: "Inicio", path: "/" },
      { name: "Contacto", path: "/contacto" },
    ]),
  ],
};

const newTab = { target: "_blank", rel: "noopener noreferrer" } as const;

export default function ContactPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(contactSchema)} />
      <SiteHeader active="/contacto" />

      <main className="wrap flex flex-col gap-4 pt-[clamp(32px,5vw,72px)] pb-[clamp(72px,8vw,110px)]">
        <section className="relative isolate overflow-hidden rounded-[28px] bg-cobalt px-6 py-14 text-center text-white sm:px-12 sm:py-20">
          <div
            aria-hidden="true"
            className="absolute -top-48 left-1/2 -z-10 size-[40rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgb(154_214_255/0.55),transparent_62%)] blur-3xl"
          />
          <Grain id="grain-contacto" opacity={0.3} className="-z-10" />

          <p className="text-[13px] font-semibold text-white/80">Contacto</p>
          <h1 className="mx-auto mt-4 max-w-[900px] font-display text-[clamp(44px,6.5vw,96px)] leading-[0.92] font-extrabold tracking-[-0.05em] text-balance">
            Hablemos de tu próximo proyecto.
          </h1>
          <p className="mx-auto mt-6 max-w-[560px] text-lg leading-[1.65] text-white/85">
            Fotógrafa y videógrafa en Jaén. Disponible para encargos de retrato, fotografía analógica y digital, vídeo y
            edición. Escríbeme por WhatsApp, llámame al +34 678 11 91 52 o contáctame por Instagram.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button asChild size="pill" className="bg-white text-cobalt hover:-translate-y-0.5 hover:bg-white">
              <a href={site.whatsapp.href} {...newTab}>
                <WhatsAppIcon className="size-4" /> Escríbeme por WhatsApp
                <span className="sr-only">(se abre en una pestaña nueva)</span>
              </a>
            </Button>
            <Button asChild size="pill" variant="lightbox" className="hover:-translate-y-0.5">
              <a href={site.phone.href}>
                <Phone className="size-4" aria-hidden="true" /> {site.phone.display}
              </a>
            </Button>
          </div>
        </section>

        <ul className="grid gap-4 md:grid-cols-3">
          <li>
            <a
              href={site.instagram.url}
              {...newTab}
              className="group flex h-full items-center gap-4 rounded-[20px] bg-white/60 p-5 transition-transform hover:-translate-y-0.5"
            >
              <CardIcon>
                <Instagram className="size-5" strokeWidth={1.75} aria-hidden="true" />
              </CardIcon>
              <CardText label="Instagram" value={site.instagram.handle} />
              <ArrowUpRight
                aria-hidden="true"
                className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
              <span className="sr-only">(se abre en una pestaña nueva)</span>
            </a>
          </li>
          <li className="flex items-center gap-3 rounded-[20px] bg-white/60 p-5 pr-4">
            <a href={site.phone.href} className="flex min-w-0 flex-1 items-center gap-4 hover:opacity-75">
              <CardIcon>
                <Phone className="size-5" strokeWidth={1.75} aria-hidden="true" />
              </CardIcon>
              <CardText label="Teléfono" value={site.phone.display} />
            </a>
            <CopyButton value={site.phone.display.replace(/\s/g, "")} label="Copiar teléfono" />
          </li>
          <li>
            <a
              href={site.cv}
              download
              className="group flex h-full items-center gap-4 rounded-[20px] bg-white/60 p-5 transition-transform hover:-translate-y-0.5"
            >
              <CardIcon>
                <FileText className="size-5" strokeWidth={1.75} aria-hidden="true" />
              </CardIcon>
              <CardText label="Currículum" value="Descargar CV (PDF)" />
              <span aria-hidden="true" className="text-muted-foreground transition-transform group-hover:translate-y-0.5">
                ↓
              </span>
            </a>
          </li>
        </ul>
      </main>

      <SiteFooter />
    </>
  );
}

function CardIcon({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-[14px] bg-cobalt/8 text-cobalt">
      {children}
    </span>
  );
}

function CardText({ label, value }: { label: string; value: string }) {
  return (
    <span className="min-w-0 flex-1">
      <span className="block text-xs font-semibold text-muted-foreground">{label}</span>
      <span className="mt-0.5 block truncate text-[17px] font-bold text-ink">{value}</span>
    </span>
  );
}
