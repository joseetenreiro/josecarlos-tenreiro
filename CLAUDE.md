# jose-portfolio

Portfolio personal de José Carlos Tenreiro (Ingeniería de Telecomunicación, radar y ML). Next.js 16 (App Router) + React 19 + TypeScript. CSS propio en `src/app/globals.css`, sin Tailwind. Sin base de datos: el contenido vive en el repo.

**Alcance:** este proyecto es solo la web. Cada proyecto del portfolio (README, vídeos, demos) lo mejora José Carlos por separado; aquí solo se muestra lo que él entregue. No proponer trabajo dentro de los repos de los proyectos.

## Comandos

```bash
npm run dev      # servidor de desarrollo, puerto 3000
npm run build    # obligatorio antes de dar un cambio por cerrado (incluye tipos)
npm run lint
```

`npx tsc --noEmit` solo funciona después de un `dev` o `build`: los tipos `PageProps`, `LayoutProps` y `next/root-params` los genera Next.

## Idiomas

- Rutas `/en/...` y `/es/...` bajo `src/app/[lang]/`. **Inglés por defecto.** `src/proxy.ts` (no `middleware.ts`: Next 16 lo renombró) redirige toda ruta sin prefijo a `/en`, o al idioma guardado en la cookie `lang` si el visitante pulsó el botón.
- Textos de interfaz en `src/i18n/en.ts` (referencia) y `src/i18n/es.ts` (tipado como `Dictionary`: si falta una clave, no compila).
- `getLocale()` y `getDictionary()` leen el idioma con `next/root-params`, sin pasarlo por props. Solo funcionan en Server Components.
- Contenido con dos idiomas dentro de los datos (proyectos): campos `Localized<T>` = `{ en, es }`.
- 404 traducido: `[lang]/[...rest]/page.tsx` llama a `notFound()` y lo pinta `[lang]/not-found.tsx`.

## Contenido

- `src/content/profile.ts`: datos de contacto y rutas del CV por idioma (`null` = no se muestra el botón).
- `src/content/projects.ts`: un objeto por proyecto. El orden del array es el orden en portada y `/work`. `size` decide la tarjeta (`big`, `side`, `wide`). `status: "in-progress"` pinta la tarjeta «en curso» sin enlace.
- Página de cada proyecto: `src/app/[lang]/work/[slug]/page.tsx`, en formato caso de estudio de arriba abajo (cabecera, vídeo, cifras, apartados con imagen alternando de lado, galería y siguiente proyecto). Sin `video` sale el hueco «Vídeo próximamente». GitHub y demo son enlaces pequeños en azul (`--link`); **si no hay demo no se muestra nada** (decisión de José Carlos: nada de demo embebida ni «próximamente»).
- Imágenes de cada proyecto en `public/projects/<slug>/`, declaradas como `Figure` (con `width`/`height` reales) en `sections[].figure` o `gallery`. Se amplían al pulsarlas (`ZoomImage`, `<dialog>` nativo). Los fotogramas sacados de los vídeos se recortan a 1920×920 para quitar la franja de subtítulos.
- En las tarjetas de la portada y `/work` no se muestran cifras: solo tipo, título, descripción y etiquetas.
- TFG: el título es el oficial de la memoria. Datos y figuras salen de la memoria (`D:\docs-personal\erasmus\TFG\ISAC_JOSE.pdf`, figuras vectoriales recortadas con PyMuPDF a 220 dpi). **No usar la cifra 27,8 % → 61,1 %** (decisión de José Carlos, 30-nov-2026). Tutores: dr inż. Piotr Korbel (Łódź) y Prof. José Manuel Riera Salís (ETSIT-UPM), en `credits`.
- Vídeos en `public/videos/<slug>.mp4` con su portada `<slug>-cover.jpg` (si se cambia una imagen, cambiar también su nombre: la caché de imágenes de Next la sirve por URL). Se copian con `-c copy -movflags +faststart` (sin recomprimir, para que empiecen a reproducirse antes de descargarse enteros). ffmpeg no está en el PATH: está en el paquete Python `imageio_ffmpeg` (`python -c "import imageio_ffmpeg; print(imageio_ffmpeg.get_ffmpeg_exe())"`).
- Foto de «Sobre mí»: `public/images/jose-tenreiro.jpg`.

## SEO y despliegue

- URL pública: `getSiteUrl()` en `src/lib/site.ts` (`NEXT_PUBLIC_SITE_URL`, si no `VERCEL_PROJECT_PRODUCTION_URL`, si no `https://josecarlos-tenreiro.vercel.app`). Nunca se lee de la petición.
- Cada página exporta `alternates: pageAlternates(locale, path)`: canónica + hreflang en/es + `x-default` (inglés). Una página nueva tiene que hacerlo también y añadirse a `staticPaths` si es fija.
- `src/app/sitemap.ts`, `robots.ts` e `icon.svg` viven en la raíz de `app/`; el proxy no los toca porque llevan extensión. La imagen para redes es `[lang]/opengraph-image.tsx` (con `next/og`, cada `<div>` con varios hijos necesita `display: flex`); las páginas de proyecto usan la portada de su vídeo.
- Despliegue previsto: repo público `josecarlos-tenreiro` en GitHub, importado en Vercel (cuenta personal, scope `jose15-faeb`). El conector de Vercel no tiene acceso a ese scope.

## Sistema visual

Dirección «Laboratorio», elegida el 30-nov-2026 frente a una editorial clara (ambas maquetas en `maquetas/`). Fondo oscuro de osciloscopio, acento verde fósforo `--accent`, Space Grotesk en titulares, Inter en texto y JetBrains Mono en datos. Animaciones respetan `prefers-reduced-motion`. Las figuras con fondo blanco se enmarcan sobre blanco (`.card__media`).

## Forma de trabajo

- Ningún commit, push ni despliegue sin OK explícito de José Carlos.
- **Sin línea `Co-Authored-By: Claude`** en los commits: José Carlos no quiere a Claude como colaborador en GitHub (historial reescrito el 1-dic-2026).
- Antes de usar una API de Next, leer `node_modules/next/dist/docs/`: esta versión cambia cosas.
- Textos en inglés y español siempre juntos: no se añade una clave a un idioma sin el otro.
- El disco D: es externo y exFAT: git necesita `safe.directory` para este repo.
