import Link from "next/link";

import { Logo } from "@/components/logo";
import { NavLinks } from "@/components/nav-links";
import { site } from "@/lib/site";

/** Cabecera clara de las páginas interiores. */
export function SiteHeader({ active }: { active?: string }) {
  return (
    <header className="wrap flex items-center justify-between gap-4 py-4 text-[13px] font-semibold">
      <Link href="/" aria-label={`${site.name}, inicio`} className="text-cobalt transition-opacity hover:opacity-70">
        <Logo label="" className="h-10" />
      </Link>
      <NavLinks active={active} />
    </header>
  );
}
