import Link from "next/link";

import { nav } from "@/lib/site";
import { cn } from "@/lib/utils";

export function NavLinks({ className, active }: { className?: string; active?: string }) {
  return (
    <nav aria-label="Principal" className={cn("flex gap-5 sm:gap-7", className)}>
      {nav.map((item) => {
        const classes = cn(
          "transition-opacity hover:opacity-70",
          active === item.href && "text-cobalt"
        );
        return item.href.startsWith("#") ? (
          <a key={item.href} href={item.href} className={classes}>
            {item.label}
          </a>
        ) : (
          <Link
            key={item.href}
            href={item.href}
            className={classes}
            aria-current={active === item.href ? "page" : undefined}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
