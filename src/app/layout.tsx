import type { Metadata } from "next";
import { Inter_Tight, Manrope } from "next/font/google";

import { PageBackground } from "@/components/page-background";
import { jsonLd, personSchema, serviceSchema, websiteSchema } from "@/lib/seo";
import { site } from "@/lib/site";

import "./globals.css";

const display = Inter_Tight({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-inter-tight",
  display: "swap",
});

const sans = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Fotógrafa y videógrafa en Jaén`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  openGraph: {
    type: "website",
    locale: "es_ES",
    siteName: site.name,
    title: `${site.name} — Fotógrafa y videógrafa en Jaén`,
    description: site.description,
  },
  twitter: { card: "summary_large_image" },
};

const siteSchema = { "@context": "https://schema.org", "@graph": [personSchema, websiteSchema, serviceSchema] };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${display.variable} ${sans.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(siteSchema)} />
        <PageBackground />
        {children}
      </body>
    </html>
  );
}
