import Image from "next/image";
import { Instagram } from "lucide-react";

import { FooterBackground } from "@/components/footer-background";
import { Grain } from "@/components/grain";
import { site } from "@/lib/site";

const DEVELOPER = {
  href: "https://vilare.online",
  label: "Portfolio personal de Vilare",
};

/** Pie grande de contacto (home). */
export function ContactFooter() {
  return (
    <footer id="contacto" className="relative isolate overflow-hidden bg-cobalt text-white">
      <FooterBackground />
      <Grain id="grain-footer" opacity={0.3} />
      <div className="wrap relative flex flex-col gap-10 pt-16 pb-7 sm:gap-12 sm:pt-20">
        <div className="grid items-end gap-8 lg:grid-cols-[1fr_1.7fr] lg:gap-12">
          <h2 className="font-display text-[clamp(44px,6.5vw,96px)] leading-[0.9] font-extrabold tracking-[-0.05em]">
            Hablemos.
          </h2>
          <div className="grid gap-6 sm:grid-cols-2">
            <ContactLink
              label="Instagram"
              value={site.instagram.handle}
              href={site.instagram.url}
              icon={<Instagram aria-hidden="true" className="size-5 shrink-0" strokeWidth={1.75} />}
            />
            <ContactLink label="Teléfono" value={site.phone.display} href={site.phone.href} />
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-4 text-xs text-white/85">
          <span>
            © {new Date().getFullYear()} {site.name}
          </span>
          <a
            href={DEVELOPER.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={DEVELOPER.label}
            className="group flex items-center gap-3 transition-opacity hover:opacity-100"
          >
            <span className="text-white/80">Desarrollador</span>
            <Image
              src="/logos/vilare.svg"
              alt="Desarrollado por Vilare"
              width={580}
              height={530}
              className="h-8 w-auto opacity-80 transition group-hover:opacity-100 object-contain"
              loading="lazy"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}

function ContactLink({
  label,
  value,
  href,
  icon,
}: {
  label: string;
  value: string;
  href: string;
  icon?: React.ReactNode;
}) {
  return (
    <a href={href} className="border-t border-white/35 pt-3.5 transition-opacity hover:opacity-75">
      <span className="block text-xs text-white/80">{label}</span>
      <span className="mt-1 flex items-center gap-2 text-lg font-semibold sm:text-xl">
        {icon}
        {value}
      </span>
    </a>
  );
}
