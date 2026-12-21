# Tasks: Optimizar imágenes del sitio

- **Spec:** [spec.md](./spec.md) · **Plan:** [plan.md](./plan.md)

- [x] T1 — Instalar `vite-imagetools`, registrarlo en `vite.config.js` y quitar `lottie-react`.
- [ ] T2 — Mover `kyro.png` a `src/assets/projects/kyro/`.
- [ ] T3 — Crear `src/data/projectImages.js` con la carga por convención de carpetas.
- [ ] T4 — Agregar `slug` y `portrait` a los proyectos en `portfolio.js`.
- [ ] T5 — Actualizar `ProjectsSection.jsx` y `ProjectCard.jsx` para usar miniatura y galería optimizadas.
- [ ] T6 — Optimizar la foto de perfil en `HeroSection.jsx`.
- [ ] T7 — Eliminar assets sin uso.
- [ ] T8 — Documentar la convención de capturas en `CLAUDE.md`.

## Verificación final

- [ ] `npm run lint` sin errores
- [ ] `npm run build` sin errores
- [ ] Peso total de imágenes ≥ 60% menor que 2200 kB y ninguna > 200 kB
- [ ] Revisado en modo claro y oscuro
- [ ] Revisado en móvil y escritorio
- [ ] Lighthouse móvil antes/después en el PR
- [ ] Todos los criterios de aceptación de la spec cumplidos
- [ ] Estado de la spec actualizado a `Implementada`
