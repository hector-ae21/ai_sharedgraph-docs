---
title: "ADR-007: Ningún modelo fuera del equipo sin acuerdo"
description: El contenido llega a un modelo solo cuando el proyecto lo nombra y una persona está de acuerdo.
---

# ADR-007: Ningún modelo fuera del equipo sin acuerdo

| Atributo | Valor |
| --- | --- |
| Estado | En vigor en `1.1.0` |
| Primera versión que lo muestra | `0.1.0`, publicada el 2026-12-27 ([changelog](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/CHANGELOG.md)) |

## Contexto { #context }

Un motor puede usar un modelo para leer documentos e imágenes. Eso envía contenido de un
proyecto a otra parte, y puede costar dinero.

## Decisión { #decision }

La política de modelos de un proyecto es `none` salvo que el almacén diga otra cosa. Con
`gemini` o `claude`, `build` lista lo que se puede enviar y pregunta, o necesita
`--yes`. `sync` nunca pregunta y necesita `--yes`. La clave de un modelo se da al motor
solo cuando la política nombra ese modelo.

## Consecuencias { #consequences }

- Por defecto, el análisis se queda en el equipo.
- Un almacén no puede enviar contenido por sí mismo: quien construye tiene que estar de
  acuerdo cada vez.
- La tarea programada no construye un proyecto con un modelo así.
- `local` se rechaza cuando la dirección del modelo no está en este equipo.
- La lista es la de los ficheros confirmados antes de las exclusiones, así que puede
  nombrar más ficheros de los que se envían.

## Evidencia { #evidence }

-
  [`src/cli/commands/build.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/cli/commands/build.ts),
  [`src/sync/store.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/store.ts),
  [`src/engines/graphify.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/engines/graphify.ts)
-
  [`workflow.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/cli/workflow.test.ts):
  "a model is not used without agreement"
-
  [`security.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/cli/security.test.ts):
  "sync lists what a model would receive and sends nothing without --yes"
-
  [`graphify.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/engines/graphify.test.ts):
  "keys reach graphify only when the policy allows the model"
-
  [`graphify.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/engines/graphify.test.ts):
  "local is refused when Ollama would not be on this computer"
