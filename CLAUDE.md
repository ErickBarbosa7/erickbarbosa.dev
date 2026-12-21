# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Reglas del proyecto

- **Sin coautor en commits ni PRs.** Nunca agregar `Co-Authored-By:` ni líneas de atribución ("Generated with Claude Code", etc.) en mensajes de commit o descripciones de PR.
- **Respetar el estilo de diseño existente.** Todo cambio visual sigue la guía de `src/context/diseno.md` (ver "Design guidelines" abajo): estilo editorial minimalista, paleta `stone`, tipografía serif/sans, formas píldora y variantes `dark:` en cada elemento. Reutilizar las clases y patrones de los componentes actuales en lugar de inventar estilos nuevos.
- **Buenas prácticas de código y estructura.**
  - Contenido en `src/data/portfolio.js`; componentes solo presentan datos.
  - Un componente por archivo en `src/components/`, hooks en `src/hooks/`, assets en `src/assets/`.
  - Componentes funcionales pequeños y reutilizables; extraer patrones repetidos (como `FadeIn`) en vez de duplicarlos.
  - Campos opcionales en los datos deben manejarse con renderizado condicional, sin romper la UI.
  - Accesibilidad: `alt` descriptivo en imágenes, `aria-label` en botones solo con ícono, enlaces externos con `rel="noopener noreferrer"`.
  - Antes de dar un cambio por terminado: `npm run lint` y `npm run build` sin errores.
- **Spec-Driven Development.** Toda feature nueva empieza con una spec en `specs/NNN-nombre-feature/` (`spec.md` → `plan.md` → `tasks.md`, copiando de `specs/_templates/`). No escribir código hasta que el usuario apruebe la spec. Flujo completo en `specs/README.md`.
- **Flujo de GitHub.** Nunca commitear directo a `main`. Cada cambio va en una rama (`feat/NNN-...`, `fix/...`, `chore/...`, `docs/...`) y entra por Pull Request usando `.github/pull_request_template.md`, con merge *squash*. Mensajes de commit con Conventional Commits en español (`feat: agrega sección de educación`). Push y PR solo cuando el usuario lo pida.

## Overview

Personal portfolio for Erick Barbosa: a single-page landing site built with React 19 + Vite 8, Tailwind CSS v4, Framer Motion, Lucide icons and lottie-react. Plain JavaScript/JSX (no TypeScript). All user-facing copy and code comments are in Spanish — keep it that way. Planned deploy target: Vercel.

## Commands

- `npm run dev` — Vite dev server with HMR
- `npm run build` — production build to `dist/`
- `npm run preview` — serve the built `dist/`
- `npm run lint` — ESLint (flat config in `eslint.config.js`)

There is no test suite.

## Architecture

- **Content is data-driven.** All text (personal info, about, experience, projects, skills) lives in `src/data/portfolio.js` as the `PORTFOLIO_DATA` object. Components read from it; edit content there, not in JSX.
- **Project screenshots load by folder convention.** Put files in `src/assets/projects/<slug>/` (`png`, `jpg`, `jpeg`, `webp`) and set `slug: "<slug>"` on the project in `portfolio.js`; no imports needed. Alphabetical filename order is gallery order, first file is the cover. `src/data/projectImages.js` globs them through `vite-imagetools`, which converts to WebP at build time in two sizes: 800 px thumbnail (`ProjectCard`) and 1600 px full (`ProjectModal` gallery). Each image comes with `as=metadata` (`{ src, width, height }`); `ProjectCover` shows landscape covers full-bleed with a thin inset and concentric corners, portrait ones inside a phone frame (the modal does the same), so orientation needs no data flag. Projects without screenshots get a typographic placeholder. Covers should be 16:10 to avoid side cropping. Don't pre-convert or hand-import screenshots.
- **Section order** is composed in `src/App.jsx` (Navbar → Hero → Skills → Experience → Projects → Footer). Sections use `id` anchors + `scroll-mt-24` for Navbar smooth-scroll links.
- **Dark mode** is class-based: `src/index.css` declares `@custom-variant dark` on `.dark`. `src/hooks/useTheme.js` toggles `.dark` on `<html>` and persists to `localStorage` key `theme` (falls back to `prefers-color-scheme`). An inline script in `index.html` applies the same logic before render to avoid flash — keep both in sync if changing the key or logic.
- **Tailwind v4** is configured via the `@tailwindcss/vite` plugin and the `@theme` block in `src/index.css` (no `tailwind.config.js`). Fonts: `font-serif` (Playfair Display) for headings, `font-sans` (Inter) for body/UI.
- `FadeIn.jsx` is the shared scroll-reveal wrapper (Framer Motion `whileInView`, once). Social icons (GitHub/LinkedIn) are custom SVG components in `components/icons.jsx`.
- Static files served as-is are in `public/` (favicon, CV PDF at `public/cv/CV_Erick_Barbosa.pdf`).

## Design guidelines

`src/context/` holds the original planning docs (Spanish): `planeacion.md` (scope/sections), `fases.md` (phases), `diseno.md` (UI spec). Key rules from `diseno.md`:
- Editorial, minimalist style with lots of whitespace; Tailwind `stone` palette.
- Light: cream background `#FDFBF7`, white cards, `stone-900` text, `stone-500` secondary, `stone-200` borders. Dark: `stone-950` bg, `stone-900` cards, `stone-50` text, `stone-400` secondary, `stone-800` borders.
- Pill-shaped buttons (`rounded-full`); primary solid, secondary thin border + transparent. Large rounded cards (`rounded-[2rem]`).
- Every new UI element must have `dark:` variants.
