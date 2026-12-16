import { createHash, timingSafeEqual } from "node:crypto";

import { revalidatePath } from "next/cache";

/**
 * Fuerza a que la web vuelva a pedir las fotos a Cloudinary al instante.
 *
 * Dos formas de llamarlo:
 *  1. Notificaciones de Cloudinary (Settings → Webhook Notifications) apuntando a
 *     https://tu-dominio/api/revalidate — se comprueba la firma X-Cld-Signature.
 *  2. Manualmente: POST https://tu-dominio/api/revalidate?secret=REVALIDATE_SECRET
 *
 * Sin esto, los cambios aparecen igualmente en CLOUDINARY_REVALIDATE_SECONDS.
 */
export async function POST(request: Request) {
  const body = await request.text();

  if (!isAuthorized(request, body)) {
    return Response.json({ ok: false, error: "No autorizado" }, { status: 401 });
  }

  revalidatePath("/", "layout");
  return Response.json({ ok: true, revalidatedAt: new Date().toISOString() });
}

function isAuthorized(request: Request, body: string) {
  const secret = process.env.REVALIDATE_SECRET;
  const querySecret = new URL(request.url).searchParams.get("secret");
  if (secret && querySecret && safeEqual(querySecret, secret)) return true;

  // Firma de Cloudinary: sha1(cuerpo + timestamp + api_secret)
  const apiSecret = process.env.CLOUDINARY_API_SECRET;
  const timestamp = request.headers.get("x-cld-timestamp");
  const signature = request.headers.get("x-cld-signature");
  if (!apiSecret || !timestamp || !signature) return false;

  // Rechaza notificaciones de más de 2 horas
  if (Math.abs(Date.now() / 1000 - Number(timestamp)) > 7200) return false;

  const expected = createHash("sha1").update(body + timestamp + apiSecret).digest("hex");
  return safeEqual(signature, expected);
}

function safeEqual(a: string, b: string) {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  return bufA.length === bufB.length && timingSafeEqual(bufA, bufB);
}
