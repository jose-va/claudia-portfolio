import { ImageResponse } from "next/og";

import { LOGO_RATIO, whiteLogoDataUri } from "@/lib/brand-image";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Icono de la pantalla de inicio en iOS: monograma blanco sobre cobalto (iOS redondea las esquinas). */
export default async function AppleIcon() {
  const logo = await whiteLogoDataUri();
  const width = 120;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#0b2fa8",
        }}
      >
        <img src={logo} alt="" width={width} height={Math.round(width / LOGO_RATIO)} />
      </div>
    ),
    size
  );
}
