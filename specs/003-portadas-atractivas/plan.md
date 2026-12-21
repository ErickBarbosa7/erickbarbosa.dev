# Plan: Portadas de proyectos atractivas y consistentes

- **Spec:** [spec.md](./spec.md)

## Resumen técnico

Nuevo componente `ProjectCover` que dibuja la portada: marco de navegador para capturas horizontales, marco de teléfono para verticales y placeholder tipográfico cuando no hay capturas. La orientación se obtiene de las dimensiones reales de cada imagen con `as=metadata` de `vite-imagetools`, así que se elimina el campo `portrait` de los datos.

## Cambios en datos

- `src/data/projectImages.js`: las consultas agregan `as=metadata`; cada captura es `{ src, width, height }` en lugar de una URL.
- `src/data/portfolio.js`: se quita `portrait` de StudyHub y Sonder.

## Capturas

| Proyecto | Cambio |
|---|---|
| Kyro System | `kyro.png` → captura de la landing en vivo (antes: logo) |
| Meraki | `meraki.png` → app en vivo con una palabra descubierta; `meraki1.png` → pantalla inicial en vivo; se elimina `meraki2.png` (diseño oscuro anterior) |
| Capitán Grill | `capitangrill.png` → landing en vivo (antes: foto con título recortado); se mantienen las 3 del panel |
| Sonder | Se intercambian `sonder.png` y `sonder1.png`: la landing web pasa a portada, el gráfico de Play Store a la galería |

## Componentes y archivos

| Archivo | Acción | Detalle |
|---|---|---|
| `src/components/ProjectCover.jsx` | Crear | Fondo degradado `stone` + marco navegador / teléfono / placeholder. Hover: el marco sube. |
| `src/components/ProjectCard.jsx` | Modificar | Usa `ProjectCover`; recibe `cover` (objeto) en lugar de `thumbnail` y `portrait`. |
| `src/components/ProjectModal.jsx` | Modificar | Galería con el mismo fondo; capturas completas (`object-contain`), con marco de teléfono si son verticales y sombra si son horizontales. |
| `src/components/ProjectsSection.jsx` | Modificar | Pasa `cover={thumbs[0]}`; quita `portrait`. |
| `CLAUDE.md` | Modificar | Convención actualizada: orientación automática, sin `portrait`. |

## Diseño

- Fondo: degradado `from-stone-100 to-stone-200` (oscuro: `from-stone-800 to-stone-900`).
- Navegador: esquinas `rounded-t-xl`, barra con tres puntos `stone-300`, sombra amplia; asoma desde abajo.
- Teléfono: borde `stone-900` de 6 px, esquinas `rounded-[1.75rem]`.
- Placeholder: nombre en `font-serif` itálica y tecnologías en `font-mono` con tracking amplio.
- Altura de portada `h-52` en todas las tarjetas.

## Riesgos y alternativas

- **`as=metadata`** cambia la forma de lo que devuelve el glob; todos los consumidores se actualizan en el mismo cambio.
- **Capturas de sitios en vivo** quedan desactualizadas si los proyectos cambian; reemplazarlas es solo copiar archivos.
