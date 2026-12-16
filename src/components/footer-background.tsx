import Image from "next/image";

import footerImg from "@/assets/footer.jpg";

/**
 * Fondo de los pies de página ("SOUL & ESSENCE").
 * Lleva una capa azul noche para que el texto blanco se lea bien (contraste ≥ 4.5:1).
 * El padre necesita `relative isolate overflow-hidden`.
 */
export function FooterBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <Image src={footerImg} alt="" fill unoptimized placeholder="blur" sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-night/40" />
    </div>
  );
}
