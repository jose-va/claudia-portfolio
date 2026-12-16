import Image from "next/image";

import fondo from "@/assets/fondo.jpg";

/**
 * Fondo general de toda la web: imagen fija detrás del contenido
 * con un velo blanco para que el texto siga siendo legible.
 */
export function PageBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
      <Image
        src={fondo}
        alt=""
        fill
        priority
        unoptimized
        placeholder="blur"
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-white/45" />
    </div>
  );
}
