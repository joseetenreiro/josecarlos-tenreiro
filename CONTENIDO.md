# Cómo editar la web

Guía práctica para cambiar textos, proyectos, vídeos e imágenes de **josecarlos-tenreiro.vercel.app**. Todo el contenido vive en este repositorio: no hay base de datos ni panel.

> Regla de oro: **todo texto va en inglés y en español**. Si añades algo en un idioma y no en el otro, la web no compila (TypeScript lo comprueba).

## 1. Ver la web en tu ordenador

```powershell
cd D:\claude\proyectos\jose-portfolio
npm run dev
```

Abre `http://localhost:3000/en` (o `/es`). Los cambios se ven al guardar el archivo, sin recargar.

## 2. Dónde está cada cosa

| Quiero cambiar… | Archivo |
|---|---|
| Textos de portada, Sobre mí, Contacto, menú, 404 | `src/i18n/en.ts` y `src/i18n/es.ts` (mismas claves en los dos) |
| Email, teléfono, LinkedIn, GitHub, CV | `src/content/profile.ts` |
| Proyectos: títulos, textos, cifras, vídeo, figuras, enlaces | `src/content/projects.ts` |
| Tu foto | `public/images/jose-tenreiro.jpg` |
| Vídeos y sus portadas | `public/videos/<slug>.mp4` y `public/videos/<slug>-cover.jpg` |
| Figuras de cada proyecto | `public/projects/<slug>/` |
| Colores, tipografías, tamaños | `src/app/globals.css` (colores en `:root`, al principio) |
| Animaciones de Sobre mí (radar, constelación…) | `src/components/AboutVisuals.tsx` |
| Imagen al compartir la web en redes | `src/app/[lang]/opengraph-image.tsx` |

`<slug>` es el identificador del proyecto en la URL, por ejemplo `isac-5g-radar` en `/en/work/isac-5g-radar`.

## 3. Cambiar un texto

Busca la frase en `src/i18n/es.ts` y cámbiala; luego haz lo mismo con su versión en `src/i18n/en.ts`. Para textos de un proyecto, búscala en `src/content/projects.ts`: cada texto tiene la forma `{ en: "…", es: "…" }`.

## 4. Añadir el CV descargable

1. Copia los PDF a `public/cv/`, por ejemplo `public/cv/cv-jose-carlos-tenreiro-es.pdf` y `…-en.pdf`.
2. En `src/content/profile.ts` cambia `cv: { en: null, es: null }` por las rutas:
   `cv: { en: "/cv/cv-jose-carlos-tenreiro-en.pdf", es: "/cv/cv-jose-carlos-tenreiro-es.pdf" }`.
3. El botón «Descargar CV» aparece solo en la portada y en Sobre mí. Si un idioma no tiene CV, déjalo en `null`.

## 5. Añadir un proyecto nuevo

1. **Elige un slug** corto en minúsculas con guiones: `mi-proyecto`.
2. **Copia los archivos**:
   - Vídeo: `public/videos/mi-proyecto.mp4`
   - Portada: `public/videos/mi-proyecto-cover.jpg` (1280×720)
   - Figuras: `public/projects/mi-proyecto/*.png|jpg`
3. **Añade el objeto** en `src/content/projects.ts`, dentro de `projects: [ … ]`. El orden del array es el orden en la portada y en Proyectos. Plantilla:

```ts
{
  slug: "mi-proyecto",
  status: "published", // o "in-progress": sale con el recuadro «En curso»
  year: "2027",
  kind: { en: "Python · Machine learning", es: "Python · Machine learning" },
  title: { en: "Title", es: "Título" },
  summary: { en: "One-line description.", es: "Descripción de una línea." },
  role: { en: "Personal project", es: "Proyecto personal" },
  tags: ["Python", "PyTorch"],
  cover: { src: "/videos/mi-proyecto-cover.jpg", alt: { en: "…", es: "…" } },
  badge: { en: "Video · 1:20", es: "Vídeo · 1:20" },
  video: {
    src: "/videos/mi-proyecto.mp4",
    poster: "/videos/mi-proyecto-cover.jpg",
    duration: "1:20",
    subtitles: { en: "English subtitles", es: "Subtítulos en inglés" },
    previewStart: 10, // segundo en que empieza la vista previa al pasar el ratón
  },
  links: { repo: "https://github.com/…", demo: "https://…" }, // demo solo si existe
  // credits: [{ name: "…", role: { en: "…", es: "…" } }], creditsLabel: "team",
  highlights: [
    { value: { en: "90 %", es: "90 %" }, label: { en: "…", es: "…" } },
  ],
  sections: [
    {
      title: { en: "The problem", es: "El problema" },
      body: { en: "…", es: "…" },
      figure: {
        src: "/projects/mi-proyecto/figura.png", width: 1600, height: 900,
        alt: { en: "…", es: "…" },
        caption: { en: "…", es: "…" },
      },
    },
  ],
  gallery: [], // más figuras con el mismo formato que `figure`
},
```

Sin `video`, la página muestra «Vídeo próximamente». Sin `demo`, no sale el enlace. Sin `highlights` (`[]`), no salen cifras. El proyecto entra solo en el sitemap.

**`width` y `height` tienen que ser los reales** de cada imagen. Para verlos:

```powershell
python -c "from PIL import Image; import glob; [print(f, Image.open(f).size) for f in glob.glob('public/projects/mi-proyecto/*')]"
```

## 6. Preparar un vídeo y su portada

ffmpeg no está en el PATH, pero viene con el paquete de Python `imageio_ffmpeg`:

```powershell
$ff = python -c "import imageio_ffmpeg; print(imageio_ffmpeg.get_ffmpeg_exe())"
```

Copiar el vídeo sin perder calidad y preparado para empezar a reproducirse antes de descargarse:

```powershell
& $ff -i "C:\ruta\mi-video.mp4" -c copy -movflags +faststart public\videos\mi-proyecto.mp4
```

Sacar la portada en un segundo concreto (aquí, el 11):

```powershell
& $ff -ss 11 -i public\videos\mi-proyecto.mp4 -frames:v 1 -vf scale=1280:-1 -q:v 3 public\videos\mi-proyecto-cover.jpg
```

- Formato: MP4 (H.264 + AAC), 1080p. Mejor por debajo de 50 MB por vídeo.
- **Si cambias una imagen o una portada, cámbiale también el nombre** (por ejemplo `-cover-v2.jpg`): Next y Vercel guardan las imágenes en caché por su URL y seguirían enseñando la antigua.

## 7. Comprobar y publicar

```powershell
npm run lint
```

```powershell
npm run build
```

Si los dos terminan sin errores:

```powershell
git add -A
```

```powershell
git commit -m "feat: proyecto mi-proyecto"
```

```powershell
git push
```

Cada push a `main` publica la web sola en Vercel en un minuto. Si algo falla, Vercel mantiene la versión anterior.

## 8. Reglas que conviene mantener

- Textos siempre en los dos idiomas.
- En las tarjetas de Proyectos no se muestran cifras: solo tipo, título, descripción y etiquetas. Las cifras van en `highlights`, dentro de la página del proyecto.
- Enlaces a GitHub y demo: pequeños y azules, y la demo solo si existe.
- Datos de un proyecto: los que puedas respaldar (memoria, README, resultados oficiales). Si un dato se actualiza, cámbialo en todos los sitios donde aparezca.
- Sin línea `Co-Authored-By: Claude` en los commits.

## 9. Hacerlo con Claude

Abre Claude Code en `D:\claude\proyectos\jose-portfolio` (tiene su propio `CLAUDE.md` con todo el contexto técnico) y pide, por ejemplo:

- «Añade el proyecto X: el repo es …, el vídeo está en …, pon de portada el segundo 8.»
- «Cambia el texto de Sobre mí para que diga …»
- «Añade mi CV en inglés y en español: están en …»
