import { cn } from "@/lib/utils";

/** Grano de película: ruido SVG fusionado en modo overlay. El padre necesita `relative isolate`. */
export function Grain({ id, className, opacity = 0.45 }: { id: string; className?: string; opacity?: number }) {
  return (
    <svg
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 size-full mix-blend-overlay", className)}
      style={{ opacity }}
    >
      <filter id={id}>
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} stitchTiles="stitch" />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter={`url(#${id})`} />
    </svg>
  );
}
