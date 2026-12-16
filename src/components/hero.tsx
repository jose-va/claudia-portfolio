import Image from "next/image";

import { Grain } from "@/components/grain";
import { NavLinks } from "@/components/nav-links";
import { site } from "@/lib/site";
import type { Photo } from "@/lib/types";

/** Portada a pantalla completa: foto (etiqueta "portada") teñida de cobalto + grano. */
export function Hero({ photo }: { photo: Photo | null }) {
  return (
    <section className="relative isolate flex min-h-[max(640px,100svh)] overflow-hidden bg-cobalt text-white">
      {photo ? (
        <Image src={photo.url} alt="" fill priority sizes="100vw" className="object-cover" />
      ) : (
        <div aria-hidden="true" className="hero-glow absolute inset-0" />
      )}
      {/* Duotono: conserva la luz de la foto y aplica el tono cobalto */}
      <div aria-hidden="true" className="absolute inset-0 bg-cobalt opacity-80 mix-blend-color" />
      <Grain id="grain-hero" />

      <div className="wrap relative flex flex-col justify-between gap-12 pt-7 pb-9">
        <header className="grid grid-cols-[1fr_auto] gap-6 text-[13px] leading-[1.45] font-medium md:grid-cols-[1.3fr_1fr_1fr_auto]">
          <p>
            {site.role}
            <br />
            {site.location}
          </p>
          <NavLinks className="flex-col items-end gap-1 md:flex-row md:items-start md:gap-7" />
          <p className="hidden md:block">
            <a href={site.instagram.url} className="hover:opacity-70">
              {site.instagram.handle}
            </a>
            <br />
            <a href={site.phone.href} className="hover:opacity-70">
              {site.phone.display}
            </a>
          </p>
          <p className="hidden text-right md:block">
            Analógico &amp; digital
            <br />
            Desde 2016
          </p>
        </header>

        <div className="flex flex-col gap-5">
          <div className="flex max-w-[820px] flex-wrap items-end justify-between gap-6 text-[13px] font-medium">
            <span>Portfolio © {new Date().getFullYear()}</span>
            <span className="max-w-[260px]">Fotografía, vídeo y narrativa audiovisual.</span>
          </div>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h1 className="font-display text-[clamp(64px,12.5vw,200px)] leading-[0.86] font-extrabold tracking-[-0.055em]">
              Claudia
              <br />
              Linghao
            </h1>
            <div className="flex gap-6 pb-3 text-[13px] font-medium">
              <a href={site.instagram.url} className="hover:opacity-70">
                Instagram
              </a>
              <a href="#proyectos" className="hover:opacity-70">
                Ver proyectos ↓
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
