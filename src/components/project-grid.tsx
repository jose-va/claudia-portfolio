"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import type { ProjectCard } from "@/lib/types";
import { cn } from "@/lib/utils";

type View = "grid" | "list";

function countLabel(count: number) {
  if (count === 0) return "Próximamente";
  return count === 1 ? "1 foto" : `${count} fotos`;
}

export function ProjectGrid({ projects, title }: { projects: ProjectCard[]; title: string }) {
  const [view, setView] = useState<View>("grid");

  return (
    <div>
      <div className="mb-7 flex items-baseline justify-between gap-4">
        <h2 className="font-display text-[30px] leading-tight font-semibold tracking-[-0.025em]">{title}</h2>
        <ToggleGroup
          type="single"
          variant="text"
          size="lg"
          value={view}
          onValueChange={(value) => value && setView(value as View)}
          aria-label="Vista de los proyectos"
          className="gap-1"
        >
          <ToggleGroupItem value="grid" className="text-[13px] font-semibold">
            Cuadrícula
          </ToggleGroupItem>
          <ToggleGroupItem value="list" className="text-[13px] font-semibold">
            Lista
          </ToggleGroupItem>
        </ToggleGroup>
      </div>

      {projects.length === 0 ? (
        <p className="text-body">Muy pronto habrá proyectos aquí.</p>
      ) : view === "grid" ? (
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {projects.map((p) => (
            <li key={p.slug}>
              <Link href={`/proyectos/${p.slug}`} className="group flex flex-col gap-3.5 outline-none">
                <div className="relative aspect-[3/4] overflow-hidden rounded-[20px] group-focus-visible:ring-[3px] group-focus-visible:ring-ring/50">
                  {p.cover ? (
                    <Image
                      src={p.cover.url}
                      alt={p.cover.alt || p.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
                    />
                  ) : (
                    <div aria-hidden="true" className={cn("absolute inset-0", p.gradient)} />
                  )}
                </div>
                <div className="flex justify-between gap-3 text-sm">
                  <div>
                    <p className="text-base font-bold">{p.title}</p>
                    {p.format && <p className="mt-0.5 text-muted-foreground">{p.format}</p>}
                  </div>
                  <span className="whitespace-nowrap text-muted-foreground">{countLabel(p.count)}</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <ol className="border-t">
          {projects.map((p, i) => (
            <li key={p.slug}>
              <Link
                href={`/proyectos/${p.slug}`}
                className="grid grid-cols-[40px_1fr_32px] items-center gap-4 border-b py-6 transition-colors hover:bg-mist/60 sm:grid-cols-[56px_1fr_auto_40px]"
              >
                <span className="text-[13px] text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-display text-[clamp(22px,3vw,36px)] font-semibold tracking-[-0.03em]">
                  {p.title}
                </span>
                <span className="hidden text-sm text-muted-foreground sm:block">
                  {[p.format, countLabel(p.count)].filter(Boolean).join(" · ")}
                </span>
                <span aria-hidden="true" className="text-right text-xl text-cobalt">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
