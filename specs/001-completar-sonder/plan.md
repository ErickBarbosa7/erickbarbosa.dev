# Plan: Completar proyecto Sonder

- **Spec:** [spec.md](./spec.md)
- **Depende de:** spec 002 (carga de capturas por carpeta). La rama parte de `feat/002-optimizar-imagenes`.

## Resumen técnico

Solo datos y assets: completar el proyecto y la experiencia de Sonder en `portfolio.js` y agregar sus capturas en `src/assets/projects/sonder/`. No se tocan componentes; el pipeline de la spec 002 genera miniaturas y galería automáticamente.

## Cambios en datos

Proyecto `Sonder` en `src/data/portfolio.js`:

| Campo | Valor |
|---|---|
| `slug` | `sonder` |
| `portrait` | `true` (la mayoría de las capturas son verticales) |
| `role` | `Desarrollador Full-Stack` |
| `challenge` | Problema (compras en Excel, correos y WhatsApp), las tres apps sobre una sola API, flujo de punta a punta y desarrollo con Spec-Driven Development. |
| `features` | Las cuatro actuales más las tres apps |
| `stack` | Angular, Laravel, PostgreSQL, Flutter, Docker |
| `stackFull` | Angular, TypeScript, Tailwind CSS, Laravel, PHP, PostgreSQL, Laravel Sanctum, Flutter, Dart, Riverpod, Docker, Render, Netlify |
| `liveDemoUrl` | `https://sonder-live.netlify.app` |
| `githubUrl` | `https://github.com/ErickBarbosa7/Sonder-Finance` |

Experiencia de Sonder: `role` → `Desarrollador Full-Stack`, `period` → `Nov 2026 - Actualidad`.

## Capturas

`src/assets/projects/sonder/`, en orden de galería:

| Archivo | Origen |
|---|---|
| `sonder.png` | Gráfico promocional de Play Store (portada) |
| `sonder1.png` | Landing pública, recortada al hero (sin el aviso de Netlify) |
| `sonder2.png` – `sonder5.png` | App móvil: inicio, solicitudes, detalle de solicitud, nueva solicitud |

## Diseño

Sin cambios visuales: se reutilizan tarjeta, modal y galería. Con `portrait: true` las capturas horizontales se ven completas con `object-contain`, igual que la portada de StudyHub.

## Riesgos y alternativas

- **CV vs landing:** el CV dice "Desarrollador"; en la landing se usa "Desarrollador Full-Stack" porque describe mejor el trabajo (API, web y móvil). Sugerencia: alinear el CV en su próxima versión.
- **Sin capturas del panel web:** requiere iniciar sesión. Se pueden agregar después copiando archivos a la carpeta.
