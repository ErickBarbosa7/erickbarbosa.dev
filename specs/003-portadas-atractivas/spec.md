# Spec: Portadas de proyectos atractivas y consistentes

- **ID:** 003
- **Estado:** Implementada
- **Issue:** #9
- **Fecha:** 2026-12-21

## Problema

La sección de proyectos es lo primero que revisa un reclutador, y hoy sus portadas no venden el trabajo:

- **Kyro System:** la portada es solo el logo, recortado ("Kyro-Syste…").
- **Meraki:** la portada es el logo; no muestra la aplicación.
- **Capitán Grill:** foto con el título cortado por el recorte.
- **StudyHub y Sonder:** capturas horizontales dentro de un marco pensado para verticales; se ven pequeñas y con franjas vacías.
- **Bravo y Nestly:** sin capturas; muestran un `</>` genérico que no dice nada del proyecto.
- Cada portada usa un estilo distinto (fondo claro, oscuro, foto, logo), así que la cuadrícula se ve desordenada.

## Historias de usuario

- Como **reclutador**, quiero ver la interfaz real de cada proyecto en la tarjeta para entender qué construyó sin abrir nada.
- Como **reclutador**, quiero una sección de proyectos pulida y consistente porque refleja el cuidado por el detalle del candidato.
- Como **dueño del portafolio**, quiero que agregar un proyecto nuevo mantenga el mismo estilo sin editar imágenes a mano.

## Propuesta visual

- **Marco uniforme:** cada portada muestra la captura dentro de un marco de **ventana de navegador** (barra superior con tres puntos) o de **teléfono** para proyectos móviles, sobre un fondo suave de la paleta `stone` (cálido en modo claro, oscuro en modo oscuro). La captura asoma desde abajo del marco con sombra ligera, estilo editorial.
- **Hover:** el marco sube ligeramente y la captura hace un zoom sutil, en lugar del zoom de toda la imagen.
- **Portadas con interfaz real:** se reemplazan los logos por capturas de la aplicación en vivo:
  - Kyro System (`kyro-system.vercel.app`), Meraki (`getmeraki.vercel.app`) y Capitán Grill (`capitan-grill.vercel.app`).
  - Las capturas que solo muestran el logo se eliminan; las de diseños anteriores se reemplazan por capturas actuales. Las del panel de Capitán Grill se mantienen en la galería.
- **Sin capturas (Bravo, Nestly):** placeholder tipográfico en estilo editorial (nombre del proyecto en serif sobre el fondo del marco, con las tecnologías principales), en lugar de `</>`.
- **Modal:** la galería usa el mismo fondo y marco para que se vea igual que la tarjeta.

## Criterios de aceptación

- [x] Todas las tarjetas usan el mismo sistema de marco y fondo.
- [x] Ninguna portada muestra un logo recortado ni franjas vacías por proporción incorrecta.
- [x] Kyro System, Meraki y Capitán Grill tienen como portada una captura real de su interfaz.
- [x] Proyectos móviles (StudyHub, Sonder) se ven bien: marco de navegador para capturas de escritorio y de teléfono para capturas móviles.
- [x] Bravo y Nestly tienen un placeholder con identidad, no `</>`.
- [x] La galería del modal mantiene el estilo.
- [x] Agregar capturas sigue siendo solo copiar archivos a `src/assets/projects/<slug>/` (convención de la spec 002).
- [x] Funciona en modo claro y oscuro.
- [x] Funciona en móvil y escritorio.
- [x] Sin pérdida de rendimiento: las capturas nuevas pasan por la optimización WebP de la spec 002.

## Fuera de alcance

- Cambiar textos, orden o datos de los proyectos.
- Rediseñar el modal más allá de la galería.
- Capturas de pantallas que requieren iniciar sesión (paneles internos).

## Decisiones

- Estilo con marco de navegador o teléfono (decidido 2026-12-21).
- Bravo y Nestly usan placeholder tipográfico (decidido 2026-12-21).
- El tipo de marco se decide por la proporción de cada captura (vertical = teléfono), así que el campo `portrait` de los datos deja de ser necesario.
- Ajuste posterior (2026-12-21): se quitó la ventana de navegador y el panel gris de la portada para evitar el doble contorno. La captura horizontal ocupa la portada con un margen fino y esquinas concéntricas a la tarjeta; el teléfono y el placeholder se mantienen.
