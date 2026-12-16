import Link from "next/link";

import { NavLinks } from "@/components/nav-links";
import { site } from "@/lib/site";

/** Cabecera clara de las páginas interiores. */
export function SiteHeader({ active }: { active?: string }) {
  return (
    <header className="wrap flex items-center justify-between gap-4 py-5 text-[13px] font-semibold">
      <Link
        href="/"
        className="font-display text-lg font-extrabold tracking-[-0.03em] text-cobalt transition-opacity hover:opacity-70"
      >
        {site.name}
      </Link>
      <NavLinks active={active} />
    </header>
  );
}
