import { FooterBackground } from "@/components/footer-background";
import { site } from "@/lib/site";
import { MapPin } from "lucide-react";

/** Pie compacto de las páginas interiores. */
export function SiteFooter() {
  return (
    <footer
      id="contacto"
      className="relative isolate overflow-hidden bg-cobalt text-white"
    >
      <FooterBackground />
      <div className="wrap relative flex flex-wrap justify-between gap-4 py-5 text-[13px] font-medium">
        <span>
          © {new Date().getFullYear()} {site.name}
        </span>
        <div className="flex flex-wrap gap-1">
          <MapPin size={15} />
          <span>Jaén, España</span>
        </div>
      </div>
    </footer>
  );
}
