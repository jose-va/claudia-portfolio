import { ImageResponse } from "next/og";

import { LOGO_RATIO, whiteLogoDataUri } from "@/lib/brand-image";
import { defaultOgImageAlt } from "@/lib/seo";
import { site } from "@/lib/site";

export const alt = defaultOgImageAlt;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Imagen por defecto al compartir cualquier página que no tenga una propia. */
export default async function OpengraphImage() {
  const logo = await whiteLogoDataUri();
  const logoHeight = 88;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          color: "#ffffff",
          backgroundColor: "#0b2fa8",
          backgroundImage:
            "radial-gradient(ellipse 60% 70% at 78% 30%, rgba(154,214,255,0.55) 0%, rgba(47,107,230,0.35) 40%, rgba(11,47,168,0) 75%)",
        }}
      >
        <img src={logo} alt="" width={Math.round(logoHeight * LOGO_RATIO)} height={logoHeight} />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 132, fontWeight: 800, letterSpacing: "-0.05em", lineHeight: 0.9 }}>
            {site.name}
          </div>
          <div style={{ display: "flex", marginTop: 28, fontSize: 38, opacity: 0.88 }}>
            {`${site.role} · Analógico & digital`}
          </div>
        </div>
      </div>
    ),
    size
  );
}
