import Image from "next/image";

import fondoLocal from "@/assets/fondo.jpg";
import { cloudinaryConfig, getFirstPhotoByTag } from "@/lib/cloudinary";

/**
 * Fondo general de toda la web: imagen fija detrás del contenido
 * con un velo blanco para que el texto siga siendo legible.
 *
 * Usa la foto más reciente con la etiqueta "fondo" en Cloudinary
 * (CLOUDINARY_BACKGROUND_TAG); si no hay ninguna, src/assets/fondo.jpg.
 */
export async function PageBackground() {
  const photo = await getFirstPhotoByTag(cloudinaryConfig.backgroundTag);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
      {photo ? (
        <Image src={photo.url} alt="" fill priority sizes="100vw" className="object-cover" />
      ) : (
        <Image
          src={fondoLocal}
          alt=""
          fill
          priority
          unoptimized
          placeholder="blur"
          sizes="100vw"
          className="object-cover"
        />
      )}
      <div className="absolute inset-0 bg-white/45" />
    </div>
  );
}
