import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Cloudinary hace el redimensionado y el formato (f_auto, q_auto):
    // next/image solo genera las URLs adecuadas para cada ancho.
    loader: "custom",
    loaderFile: "./src/lib/cloudinary-loader.ts",
  },
};

export default nextConfig;
