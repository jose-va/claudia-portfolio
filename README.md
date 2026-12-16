# Portfolio · Claudia Linghao

Portfolio de fotografía hecho con **Next.js (App Router)**, **Tailwind CSS v4** y componentes de **shadcn/ui**.
Las fotos se leen de **Cloudinary** por etiquetas: si subes, borras o re-etiquetas fotos allí, la web se actualiza sola.

## Rutas

| Ruta | Contenido |
| --- | --- |
| `/` | Portada, enfoque, proyectos (cuadrícula / lista), archivo, sobre mí y contacto |
| `/proyectos` | Todos los proyectos |
| `/proyectos/[slug]` | Galería masonry de un proyecto con visor a pantalla completa |
| `/archivo` | Todas las fotos con la etiqueta del portfolio |
| `/sobre-mi` | CV completo y descarga en PDF |
| `/api/revalidate` | Actualización inmediata (webhook de Cloudinary) |

## Puesta en marcha

Necesitas [Node.js](https://nodejs.org) 20.9 o superior.

```bash
npm install
cp .env.example .env.local   # en Windows: copy .env.example .env.local
npm run dev                   # http://localhost:3000
```

Rellena `.env.local` con los datos de Cloudinary → **Settings → API Keys** (cloud name, API key y API secret).
Sin credenciales la web funciona igual y muestra los degradados del diseño en lugar de fotos.

## Cómo organizar las fotos en Cloudinary

Todo funciona con **etiquetas (tags)**. Una misma foto puede llevar varias:

| Etiqueta | Para qué sirve |
| --- | --- |
| `portfolio` | Aparece en el **Archivo** (home y `/archivo`) |
| `proyecto-<slug>` | Pertenece al proyecto `/proyectos/<slug>`. Ej.: `proyecto-analogico` |
| `cover` | Portada de su proyecto (si no hay, se usa la primera foto) |
| `portada` | Foto de fondo de la portada de la home (se tiñe de azul) |
| `retrato` | Retrato de "Sobre mí" |
| `fondo` | Fondo general fijo de todas las páginas (con velo blanco) |
| `footer` | Fondo de los pies de página (desenfocado y oscurecido) |

Si no hay ninguna foto con `portada`, `fondo` o `footer`, se usan las imágenes de `src/assets/`
(`portada.jpg`, `fondo.jpg`, `footer.jpg`). Con varias fotos con la misma etiqueta se usa la más reciente
(o la de menor `order`).

Metadatos opcionales de cada foto (Cloudinary → la foto → **Contextual metadata**):

- `alt`: descripción para accesibilidad.
- `caption`: pie de foto en el visor.
- `order`: número para fijar el orden (1, 2, 3…). Sin él se ordenan de más reciente a más antigua.

### Proyectos

Cada etiqueta `proyecto-…` crea un proyecto **automáticamente**. Para darle un título con tildes, un formato,
una descripción o su posición en la lista, edita [`src/content/projects.ts`](src/content/projects.ts).

## Cuándo se ven los cambios

- **Automático:** cada `CLOUDINARY_REVALIDATE_SECONDS` (5 minutos por defecto) la web vuelve a preguntar a Cloudinary.
- **Al instante (opcional):** en Cloudinary → **Settings → Webhook Notifications**, añade la URL
  `https://TU-DOMINIO/api/revalidate`. Las notificaciones llegan firmadas y se verifican con tu API secret.
  También puedes forzarlo a mano con `POST https://TU-DOMINIO/api/revalidate?secret=REVALIDATE_SECRET`.

## Despliegue

Pensado para Vercel: importa el repositorio, añade las variables de `.env.example` en
**Project → Settings → Environment Variables** (con `NEXT_PUBLIC_SITE_URL` = tu dominio) y despliega.

## Estructura

```
src/
  app/                 rutas (App Router)
  components/          hero, galería masonry, cuadrícula de proyectos, pies…
  components/ui/       componentes shadcn/ui (button, badge, dialog, toggle-group…)
  content/projects.ts  títulos y textos de los proyectos
  lib/cloudinary.ts    peticiones a la Admin API de Cloudinary (solo servidor)
  lib/projects.ts      une etiquetas de Cloudinary y datos de proyectos
  lib/site.ts          nombre, contacto y navegación
public/cv-claudia-linghao.pdf
```
