import type { Metadata } from "next";

import { EmptyGallery } from "@/components/empty-gallery";
import { MasonryGallery } from "@/components/masonry-gallery";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Badge } from "@/components/ui/badge";
import { cloudinaryConfig, getPhotosByTag, isCloudinaryConfigured } from "@/lib/cloudinary";
import { breadcrumbSchema, jsonLd, pageMetadata, personId, websiteId } from "@/lib/seo";
import { site } from "@/lib/site";

export const revalidate = 300;

export const metadata: Metadata = pageMetadata({
  title: "Archivo",
  description:
    "Archivo fotográfico completo de Claudia Linghao: fotografías analógicas y digitales, retratos y series en un solo lugar.",
  path: "/archivo",
});

const archiveSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      url: `${site.url}/archivo`,
      name: `Archivo — ${site.name}`,
      inLanguage: "es",
      isPartOf: { "@id": websiteId },
      about: { "@id": personId },
    },
    breadcrumbSchema([
      { name: "Inicio", path: "/" },
      { name: "Archivo", path: "/archivo" },
    ]),
  ],
};

export default async function ArchivePage() {
  const photos = await getPhotosByTag(cloudinaryConfig.portfolioTag);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(archiveSchema)} />
      <SiteHeader />
      <main className="wrap flex flex-col gap-14 pt-[72px] pb-[clamp(72px,8vw,110px)]">
        <div className="grid items-end gap-6 lg:grid-cols-[1fr_1.7fr] lg:gap-12">
          <div className="flex flex-col gap-3">
            <Badge variant="live">
              <span aria-hidden="true" className="size-2 rounded-full bg-cyan" />
              Sincronizado con Cloudinary
            </Badge>
            <h1 className="font-display text-[clamp(52px,8vw,120px)] leading-[0.9] font-extrabold tracking-[-0.05em] text-cobalt">
              Archivo
            </h1>
          </div>
          <p className="max-w-[620px] text-lg leading-relaxed text-body">
            {photos.length > 0
              ? `${photos.length} fotografías, de la más reciente a la más antigua.`
              : "Todas las fotografías del portfolio, de la más reciente a la más antigua."}
          </p>
        </div>

        {photos.length > 0 ? (
          <MasonryGallery
            photos={photos}
            label="Archivo"
            className="columns-2 gap-3.5 md:columns-3 lg:columns-4"
            sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
          />
        ) : (
          <EmptyGallery tag={cloudinaryConfig.portfolioTag} configured={isCloudinaryConfigured} />
        )}
      </main>
      <SiteFooter />
    </>
  );
}
