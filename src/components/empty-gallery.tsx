import { cn, gradientFor } from "@/lib/utils";

const RATIOS = ["4/5", "3/2", "2/3", "1/1", "3/4", "4/3", "2/3", "3/2"];

/**
 * Se muestra cuando aún no hay fotos: mosaico de degradados del diseño y un aviso.
 * En desarrollo explica qué falta configurar.
 */
export function EmptyGallery({
  tag,
  configured,
  className,
}: {
  tag: string;
  configured: boolean;
  className?: string;
}) {
  return (
    <div className="flex flex-col gap-6">
      <p role="status" className="max-w-xl text-sm text-body">
        {configured
          ? `Todavía no hay fotos con la etiqueta «${tag}» en Cloudinary.`
          : "Muy pronto habrá fotos aquí."}
        {!configured && process.env.NODE_ENV !== "production" && (
          <span className="mt-1 block text-muted-foreground">
            (Desarrollo) Rellena las variables de Cloudinary en <code>.env.local</code> para cargar las fotos.
          </span>
        )}
      </p>
      <div aria-hidden="true" className={cn("columns-2 gap-4 lg:columns-4", className)}>
        {RATIOS.map((ratio, i) => (
          <div
            key={i}
            className={cn("mb-4 w-full break-inside-avoid rounded-[14px]", gradientFor(i))}
            style={{ aspectRatio: ratio }}
          />
        ))}
      </div>
    </div>
  );
}
