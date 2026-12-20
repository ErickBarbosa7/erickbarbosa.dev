# Spec: Optimizar imágenes del sitio

- **ID:** 002
- **Estado:** Implementada
- **Issue:** #3
- **Fecha:** 2026-12-20

## Problema

Las capturas de proyectos pesan cerca de 2.2 MB en total y todas están en PNG. La más pesada es la portada de Capitán Grill (`capitangrill.png`, ~916 kB a solo 1176×473), seguida de las capturas de Meraki (~300 kB cada una). En móvil o con conexión lenta, la sección de proyectos tarda en cargar y afecta la primera impresión y la puntuación de Lighthouse.

Además, `src/assets/` contiene archivos que ninguna parte del código usa: `hero.png`, `react.svg`, `vite.svg` y `animations/developer.json`. `projects/studyhub/studyhub1.png` tampoco se usa, pero es una pantalla real de StudyHub que quedó fuera de la galería por error: se incluirá. En `public/`, `icons.svg` tampoco se referencia.

## Historias de usuario

- Como **reclutador en el celular**, quiero que las capturas de proyectos carguen rápido para no abandonar la página.
- Como **dueño del portafolio**, quiero una buena puntuación de rendimiento en Lighthouse, porque refleja la calidad de mi trabajo.
- Como **dueño del portafolio**, quiero que agregar capturas nuevas siga siendo simple, sin pasos manuales complicados.

## Criterios de aceptación

- [x] El peso total de las imágenes de proyectos se reduce al menos un 60% respecto a hoy (~2.2 MB).
- [x] Ninguna imagen de proyecto supera los 200 kB.
- [x] La foto de perfil (`me.jpeg`, 56 kB) también se optimiza, sin perder nitidez en pantallas de alta densidad.
- [x] La calidad visual en tarjeta y en modal (pantalla completa) no se degrada de forma perceptible.
- [x] Las capturas verticales (StudyHub) se siguen viendo completas.
- [x] Las imágenes tienen dimensiones declaradas o reservan su espacio, para evitar saltos de diseño (CLS) al cargar.
- [x] Se eliminan los assets sin uso, confirmando antes que ninguno se usa.
- [x] Queda documentado en `CLAUDE.md` cómo agregar una captura nueva respetando la optimización.
- [x] Lighthouse (móvil) en rendimiento: igual o mejor que antes; se registran ambos valores en el PR.
- [x] Funciona en modo claro y oscuro, en móvil y escritorio.

## Fuera de alcance

- Cambiar el diseño de tarjetas, modal o galería.
- Optimizar fuentes, JavaScript o CSS.
- Agregar capturas nuevas (Sonder va en la spec 001).

## Decisiones

- Optimización **automática en el build** con un plugin de Vite (decidido 2026-12-20): agregar capturas nuevas debe ser solo copiar archivos a una carpeta.
- La foto de perfil también se optimiza.
