/**
 * Loader de next/image para Cloudinary.
 * Recibe la secure_url original y añade la transformación justo después de /upload/:
 *   …/image/upload/v123/foto.jpg → …/image/upload/f_auto,q_auto,c_limit,w_1200/v123/foto.jpg
 */
export default function cloudinaryLoader({
  src,
  width,
  quality,
}: {
  src: string;
  width: number;
  quality?: number;
}) {
  if (!src.includes("res.cloudinary.com") || !src.includes("/upload/")) {
    return src;
  }
  const transformation = ["f_auto", `q_${quality ?? "auto"}`, "c_limit", `w_${width}`].join(",");
  return src.replace("/upload/", `/upload/${transformation}/`);
}
