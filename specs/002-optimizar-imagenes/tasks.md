# Tasks: Optimizar imágenes del sitio

- **Spec:** [spec.md](./spec.md) · **Plan:** [plan.md](./plan.md)

- [x] T1 — Instalar `vite-imagetools`, registrarlo en `vite.config.js` y quitar `lottie-react`.
- [x] T2 — Mover `kyro.png` a `src/assets/projects/kyro/`.
- [x] T3 — Crear `src/data/projectImages.js` con la carga por convención de carpetas.
- [x] T4 — Agregar `slug` y `portrait` a los proyectos en `portfolio.js`.
- [x] T5 — Actualizar `ProjectsSection.jsx` y `ProjectCard.jsx` para usar miniatura y galería optimizadas.
- [x] T6 — Optimizar la foto de perfil en `HeroSection.jsx`.
- [x] T7 — Eliminar assets sin uso.
- [x] T8 — Documentar la convención de capturas en `CLAUDE.md`.

## Verificación final

- [x] `npm run lint` sin errores
- [x] `npm run build` sin errores
- [x] Peso total de imágenes: 2200 kB → 424 kB (−81%); la más pesada, 84 kB
- [x] Revisado en modo claro y oscuro
- [x] Revisado en móvil y escritorio
- [x] Lighthouse móvil (rendimiento): 86 antes, 86 después
- [x] Todos los criterios de aceptación de la spec cumplidos
- [x] Estado de la spec actualizado a `Implementada`
