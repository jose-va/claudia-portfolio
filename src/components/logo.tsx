import { cn } from "@/lib/utils";

const mask = "url(/logo.svg) center / contain no-repeat";

/**
 * Monograma "CL" (public/logo.svg) usado como máscara:
 * toma el color del texto (`text-white`, `text-cobalt`…), así sirve sobre fondos claros y oscuros.
 */
export function Logo({ className, label = "Claudia Linghao" }: { className?: string; label?: string }) {
  return (
    <span
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
      className={cn("inline-block aspect-[548/352] h-9 shrink-0 bg-current", className)}
      style={{ WebkitMask: mask, mask }}
    />
  );
}
