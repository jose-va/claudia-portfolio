import { site } from "@/lib/site";

/** Pie compacto de las páginas interiores. */
export function SiteFooter() {
  return (
    <footer id="contacto" className="bg-cobalt text-white">
      <div className="wrap flex flex-wrap justify-between gap-4 py-7 text-[13px] font-medium">
        <span>
          © {new Date().getFullYear()} {site.name}
        </span>
        <div className="flex flex-wrap gap-6">
          <a href={site.instagram.url} className="hover:opacity-75">
            {site.instagram.handle}
          </a>
          <a href={site.phone.href} className="hover:opacity-75">
            {site.phone.display}
          </a>
        </div>
      </div>
    </footer>
  );
}
