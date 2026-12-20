# Specs — Spec-Driven Development

Cada feature se define por escrito antes de programarse. La spec es la fuente de verdad: si el código y la spec no coinciden, se corrige uno de los dos en el mismo PR.

## Estructura

```
specs/
├── _templates/           # Plantillas base (no editar para una feature)
│   ├── spec.md
│   ├── plan.md
│   └── tasks.md
└── NNN-nombre-feature/   # Una carpeta por feature, numerada
    ├── spec.md           # Qué y por qué
    ├── plan.md           # Cómo (técnico)
    └── tasks.md          # Pasos ejecutables
```

Numeración con 3 dígitos y nombre en kebab-case: `001-seccion-educacion`, `002-capturas-sonder`.

## Flujo por feature

1. **Issue.** Crear un issue en GitHub con la plantilla "Feature".
2. **Rama.** `feat/NNN-nombre-feature` desde `main` actualizado.
3. **Spec** (`spec.md`). Problema, historias de usuario, criterios de aceptación, fuera de alcance. Sin detalles técnicos. Se revisa y aprueba antes de seguir.
4. **Plan** (`plan.md`). Componentes y archivos afectados, cambios en `portfolio.js`, decisiones de diseño según `src/context/diseno.md`, riesgos.
5. **Tasks** (`tasks.md`). Lista de pasos pequeños y verificables, en orden.
6. **Implementación.** Un commit por tarea o grupo lógico de tareas. Marcar cada tarea como hecha en `tasks.md`.
7. **Verificación.** `npm run lint` y `npm run build` sin errores; revisar en modo claro y oscuro, móvil y escritorio. Todos los criterios de aceptación cumplidos.
8. **Pull Request** hacia `main` con la plantilla, enlazando el issue (`Closes #N`) y la spec.
9. **Merge** con *squash* una vez revisado. Borrar la rama.

## Estados de una spec

Indicados en el encabezado de `spec.md`: `Borrador` → `Aprobada` → `Implementada`.

Cambios pequeños (typos, ajustes de texto, dependencias) no requieren spec, pero sí rama y PR.
