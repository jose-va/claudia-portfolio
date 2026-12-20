"use client";

import Image from "next/image";
import { useCallback, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import type { Photo } from "@/lib/types";
import { cn } from "@/lib/utils";

type Props = {
  photos: Photo[];
  /** Nombre que aparece en el visor ("Analógico · 3 / 18"). */
  label: string;
  className?: string;
  sizes?: string;
};

/** Galería en mosaico (respeta la proporción de cada foto) con visor a pantalla completa. */
export function MasonryGallery({
  photos,
  label,
  className,
  sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw",
}: Props) {
  const [index, setIndex] = useState<number | null>(null);
  const total = photos.length;
  const current = index === null ? null : photos[index];

  const go = useCallback(
    (step: number) => setIndex((i) => (i === null ? i : (i + step + total) % total)),
    [total]
  );

  const altFor = (photo: Photo, i: number) => photo.alt || `${label}, fotografía ${i + 1} de ${total}`;

  return (
    <>
      <div className={cn("columns-1 gap-3 sm:columns-2 lg:columns-3", className)}>
        {photos.map((photo, i) => (
          <div key={photo.id} className="break-inside-avoid px-1 pt-1.5 pb-3">
            <button
              type="button"
              onClick={() => setIndex(i)}
              className="group block w-full cursor-zoom-in overflow-hidden rounded-[14px] bg-mist outline-none transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-[0_16px_30px_-8px_rgb(4_10_40/0.26)] focus-visible:-translate-y-1 focus-visible:shadow-[0_16px_30px_-8px_rgb(4_10_40/0.26)] focus-visible:ring-[3px] focus-visible:ring-ring/50 motion-reduce:transition-none"
            >
              <span className="sr-only">Ampliar: </span>
              <Image
                src={photo.url}
                alt={altFor(photo, i)}
                width={photo.width}
                height={photo.height}
                sizes={sizes}
                className="h-auto w-full transition-all duration-500 ease-out group-hover:scale-[1.07] group-hover:brightness-[1.07] group-hover:contrast-[1.06] group-focus-visible:scale-[1.07] group-focus-visible:brightness-[1.07] group-focus-visible:contrast-[1.06] motion-reduce:transition-none"
              />
            </button>
          </div>
        ))}
      </div>

      <Dialog open={current !== null} onOpenChange={(open) => !open && setIndex(null)}>
        <DialogContent
          showCloseButton={false}
          overlayClassName="bg-night/95"
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") go(1);
            if (e.key === "ArrowLeft") go(-1);
          }}
          className="inset-0 top-0 left-0 flex h-dvh w-screen max-w-none translate-x-0 translate-y-0 flex-col gap-0 rounded-none border-0 bg-transparent p-0 text-white shadow-none sm:max-w-none"
        >
          {current && index !== null && (
            <>
              <div className="wrap flex items-center justify-between py-4">
                <DialogTitle className="text-[13px] font-semibold">
                  {label} · {index + 1} / {total}
                </DialogTitle>
                <DialogClose asChild>
                  <Button variant="lightbox" size="icon-lg" aria-label="Cerrar visor">
                    <X />
                  </Button>
                </DialogClose>
              </div>
              <DialogDescription className="sr-only">
                Usa las flechas del teclado o los botones para pasar de foto.
              </DialogDescription>

              <div className="flex min-h-0 flex-1 items-stretch gap-3 px-3 sm:gap-5 sm:px-5">
                <Button variant="lightbox" size="icon-lg" className="self-center" aria-label="Foto anterior" onClick={() => go(-1)}>
                  <ChevronLeft />
                </Button>
                <div className="relative h-full min-h-0 flex-1">
                  <Image
                    key={current.id}
                    src={current.url}
                    alt={altFor(current, index)}
                    fill
                    sizes="100vw"
                    className="object-contain"
                  />
                </div>
                <Button variant="lightbox" size="icon-lg" className="self-center" aria-label="Foto siguiente" onClick={() => go(1)}>
                  <ChevronRight />
                </Button>
              </div>

              <p className="wrap min-h-14 py-4 text-center text-sm text-white/80">{current.caption}</p>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
