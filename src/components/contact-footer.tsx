import { Grain } from "@/components/grain";
import { site } from "@/lib/site";

/** Pie grande de contacto (home). */
export function ContactFooter() {
  return (
    <footer id="contacto" className="relative isolate overflow-hidden bg-cobalt text-white">
      <Grain id="grain-footer" />
      <div className="wrap relative flex flex-col gap-20 pt-28 pb-10">
        <div className="grid items-end gap-12 lg:grid-cols-[1fr_1.7fr]">
          <h2 className="font-display text-[clamp(56px,9vw,140px)] leading-[0.9] font-extrabold tracking-[-0.05em]">
            Hablemos.
          </h2>
          <div className="grid gap-6 sm:grid-cols-2">
            <ContactLink label="Instagram" value={site.instagram.handle} href={site.instagram.url} />
            <ContactLink label="Teléfono" value={site.phone.display} href={site.phone.href} />
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-4 text-xs text-white/85">
          <span>
            © {new Date().getFullYear()} {site.fullName}
          </span>
          <span>{site.location}</span>
        </div>
      </div>
    </footer>
  );
}

function ContactLink({ label, value, href }: { label: string; value: string; href: string }) {
  return (
    <a href={href} className="border-t border-white/35 pt-3.5 transition-opacity hover:opacity-75">
      <span className="block text-xs text-white/80">{label}</span>
      <span className="mt-1.5 block text-[22px] font-semibold">{value}</span>
    </a>
  );
}
