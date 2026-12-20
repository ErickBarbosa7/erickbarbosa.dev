# Plan: Optimizar imágenes del sitio

- **Spec:** [spec.md](./spec.md)

## Resumen técnico

Usar `vite-imagetools` para convertir las imágenes a WebP en el build, con dos tamaños por captura: miniatura para la tarjeta y versión grande para el modal. Las capturas de cada proyecto se cargan por convención de carpetas con `import.meta.glob`, así agregar una captura nueva es solo copiar el archivo; ya no hay que escribir imports a mano.

## Línea base

- Build actual: 13 imágenes, **2200 kB** en `dist/assets/` (PNG/JPEG).

## Cambios en datos

En `src/data/portfolio.js`, cada proyecto con capturas recibe:

- `slug`: nombre de su carpeta en `src/assets/projects/<slug>/`.
- `portrait` (opcional, `true`): capturas verticales que se muestran completas (`object-contain`). Antes vivía en `PORTRAIT_PROJECTS` dentro de `ProjectsSection.jsx`; pasa a los datos porque es una propiedad del contenido.

## Convención de capturas

```
src/assets/projects/<slug>/
├── <slug>.png      # Portada: primer archivo en orden alfabético
├── <slug>1.png
└── <slug>2.png
```

Formatos aceptados: `png`, `jpg`, `jpeg`, `webp`. El orden de la galería es el orden alfabético del nombre de archivo.

## Componentes y archivos

| Archivo | Acción | Detalle |
|---|---|---|
| `package.json` | Modificar | Agregar `vite-imagetools` (dev). Quitar `lottie-react`: solo lo usaba `developer.json`, que no se importa. |
| `vite.config.js` | Modificar | Registrar el plugin `imagetools()`. |
| `src/data/projectImages.js` | Crear | Dos `import.meta.glob` (miniatura `w=800`, completa `w=1600`, WebP calidad 80, sin agrandar imágenes pequeñas). Exporta `getProjectImages(slug)` → `{ thumbs, full }`. |
| `src/components/ProjectsSection.jsx` | Modificar | Quitar los imports manuales, `projectImages` y `PORTRAIT_PROJECTS`; usar `getProjectImages(project.slug)` y `project.portrait`. |
| `src/components/ProjectCard.jsx` | Modificar | Recibir `thumbnail` en lugar de `images`; usarlo como portada. |
| `src/components/ProjectModal.jsx` | Sin cambios de API | Sigue recibiendo `images` (ahora las versiones grandes). |
| `src/components/HeroSection.jsx` | Modificar | Importar `me.jpeg?format=webp&quality=85`. Agregar `width`/`height` a la foto. |
| `src/data/portfolio.js` | Modificar | Agregar `slug` y `portrait`. |
| `src/assets/projects/kyro.png` | Mover | A `src/assets/projects/kyro/kyro.png` para seguir la convención. |
| `src/assets/hero.png`, `react.svg`, `vite.svg`, `animations/developer.json`, `public/icons.svg` | Eliminar | Sin uso (verificado con búsqueda en `src/` e `index.html`). |
| `CLAUDE.md` | Modificar | Documentar la convención de capturas. |

## Diseño

Sin cambios visuales. Tarjeta y modal ya usan contenedores de altura fija (`h-44` y `h-[250px]`–`h-[400px]`), así que no hay saltos de diseño al cargar.

## Accesibilidad y rendimiento

- Se mantienen los `alt` actuales.
- La miniatura de 800 px cubre la tarjeta (≈ 380 px de ancho) en pantallas 2x.
- `loading="lazy"` se mantiene en las tarjetas.

## Riesgos y alternativas

- **Imágenes pequeñas:** sin `withoutEnlargement`, sharp agrandaría las capturas verticales de 435 px. Se usa esa directiva.
- **Tiempo de build:** sharp procesa ~30 variantes; aumenta unos segundos. Aceptable.
- **Descartado `<picture>` con varios formatos:** WebP tiene soporte universal en navegadores actuales; no hace falta un PNG de respaldo.
- **Descartado convertir una sola vez:** obliga a un paso manual por cada captura nueva.
