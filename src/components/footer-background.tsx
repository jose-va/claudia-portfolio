import Image from "next/image";

import footerLocal from "@/assets/footer.jpg";
import { cloudinaryConfig, getFirstPhotoByTag } from "@/lib/cloudinary";

/** Desenfoque suave; scale-110 evita que el blur deje bordes claros. */
const imageClass = "scale-110 object-cover blur-sm";

/**
 * Fondo de los pies de página.
 * Usa la foto más reciente con la etiqueta "footer" en Cloudinary
 * (CLOUDINARY_FOOTER_TAG); si no hay ninguna, src/assets/footer.jpg.
 *
 * Lleva una capa azul noche para que el texto blanco se lea bien (contraste ≥ 4.5:1).
 * El padre necesita `relative isolate overflow-hidden`.
 */
export async function FooterBackground() {
  const photo = await getFirstPhotoByTag(cloudinaryConfig.footerTag);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      {photo ? (
        <Image src={photo.url} alt="" fill sizes="100vw" className={imageClass} />
      ) : (
        <Image
          src={footerLocal}
          alt=""
          fill
          unoptimized
          placeholder="blur"
          sizes="100vw"
          className={imageClass}
        />
      )}
      <div className="absolute inset-0 bg-night/45" />
    </div>
  );
}
