# Spec: Completar proyecto Sonder

- **ID:** 001
- **Estado:** Borrador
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

- [ ] La tarjeta de Sonder muestra una captura real como portada en lugar del placeholder `</>`.
- [ ] Al abrir Sonder, el modal muestra una galería con todas sus capturas.
- [ ] La tarjeta muestra las tecnologías principales (`stack`) y el modal el stack completo (`stackFull`).
- [ ] La experiencia de Sonder muestra su periodo con el mismo formato que las demás (ej. `Ene 2026 - Actualidad`).
- [ ] Si hay demo o repositorio públicos, aparecen sus enlaces; si no, la tarjeta no muestra enlaces rotos ni vacíos.
- [ ] Si el proyecto es privado o de una empresa, la UI lo indica sin mostrar enlaces (ver preguntas abiertas).
- [ ] Funciona en modo claro y oscuro.
- [ ] Funciona en móvil y escritorio.

## Fuera de alcance

- Rediseñar la tarjeta o el modal de proyectos.
- Cambiar el orden de los proyectos o de las experiencias.
- Optimizar el peso de las capturas (cubierto por la spec 002).

## Preguntas abiertas

1. ¿Qué tecnologías usa Sonder? (frontend, backend, base de datos, móvil, despliegue)
2. ¿Fechas de inicio y fin (o "Actualidad")?
3. ¿Hay demo pública y/o repositorio público? ¿O es privado/confidencial?
4. ¿Las capturas son de escritorio, de móvil, o ambas? (las verticales se muestran completas, como StudyHub)
5. ¿Tu rol fue "Desarrollador" o algo más específico, como "Desarrollador Full-Stack"?
