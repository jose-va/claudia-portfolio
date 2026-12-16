import Link from "next/link";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="wrap flex min-h-[60vh] flex-col items-start justify-center gap-6 py-24">
        <p className="text-[13px] font-semibold text-cobalt">Error 404</p>
        <h1 className="font-display text-[clamp(44px,7vw,96px)] leading-[0.92] font-extrabold tracking-[-0.05em] text-cobalt">
          Esta página no existe.
        </h1>
        <Button asChild size="pill">
          <Link href="/proyectos">Ver proyectos</Link>
        </Button>
      </main>
      <SiteFooter />
    </>
  );
}
