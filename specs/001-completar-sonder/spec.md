# Spec: Completar proyecto Sonder

- **ID:** 001
- **Estado:** Implementada
- **Issue:** #2
- **Fecha:** 2026-12-20

## Problema

Sonder es el proyecto más reciente y relevante del CV (sistema de gestión de compras multiempresa), pero en la landing aparece incompleto: la tarjeta muestra el placeholder `</>` en lugar de capturas, no tiene tecnologías, no tiene enlaces de demo ni repositorio, y su experiencia no muestra fechas. Frente a los demás proyectos se ve sin terminar, justo en el que más debería destacar.

## Historias de usuario

- Como **reclutador**, quiero ver capturas de Sonder para entender rápido qué hace el sistema.
- Como **reclutador**, quiero ver el stack de Sonder para saber si coincide con las tecnologías que busca mi empresa.
- Como **reclutador**, quiero ver las fechas de la experiencia en Sonder para entender cuánto tiempo y cuándo trabajó en él.
- Como **visitante**, quiero abrir la demo o el repositorio de Sonder (si existen) para comprobar el trabajo.

## Criterios de aceptación

- [x] La tarjeta de Sonder muestra una captura real como portada en lugar del placeholder `</>`.
- [x] Al abrir Sonder, el modal muestra una galería con todas sus capturas.
- [x] La tarjeta muestra las tecnologías principales (`stack`) y el modal el stack completo (`stackFull`).
- [x] La experiencia de Sonder muestra su periodo con el mismo formato que las demás (ej. `Ene 2026 - Actualidad`).
- [x] La tarjeta y el modal enlazan a la demo (landing) y al repositorio público.
- [x] El modal describe las tres apps (Business, Suppliers, Mobile) y el flujo de compra de punta a punta.
- [x] Funciona en modo claro y oscuro.
- [x] Funciona en móvil y escritorio.

## Fuera de alcance

- Rediseñar la tarjeta o el modal de proyectos.
- Cambiar el orden de los proyectos o de las experiencias.
- Optimizar el peso de las capturas (cubierto por la spec 002).

## Datos del proyecto

Fuente: repositorio local `../../Sonder-Finance` (relativo a la raíz de este repo) (https://github.com/ErickBarbosa7/Sonder-Finance, público).

- **Qué es:** plataforma de gestión de compras empresariales (procurement) con tres apps sobre una sola API: Sonder Business (panel empresarial, Angular), Sonder Suppliers (portal de proveedores, Angular) y Sonder Mobile (app de empleados, Flutter, publicada para Android).
- **Rol:** Desarrollador Full-Stack. Autor de todos los commits del repositorio.
- **Periodo:** `Nov 2026 - Actualidad` (primer commit 30 nov 2026; sigue en desarrollo).
- **Stack resumido (tarjeta):** Angular, Laravel, PostgreSQL, Flutter, Docker.
- **Stack completo (modal):** Angular, TypeScript, Tailwind CSS, Laravel, PHP, PostgreSQL, Laravel Sanctum, Flutter, Dart, Riverpod, Docker, Render, Netlify.
- **Demo:** https://sonder-live.netlify.app (landing pública).
- **Repositorio:** https://github.com/ErickBarbosa7/Sonder-Finance
- **Capturas disponibles** (`Sonder-Finance/docs/img/play-store/`): `feature-graphic-1024x500.png` (horizontal, sirve de portada) y 7 capturas verticales de la app móvil (1080×1920). Captura de la landing pública tomada de https://sonder-live.netlify.app. El panel web requiere cuenta, así que no hay capturas de su interior.
- **Metodología:** Spec-Driven Development, con más de 70 specs en el repositorio; vale mencionarlo en el reto del proyecto.

## Decisiones

- Periodo `Nov 2026 - Actualidad` (decidido 2026-12-20).
- Las capturas se agregan con la convención de carpetas de la spec 002, así que esta feature depende de ella.
