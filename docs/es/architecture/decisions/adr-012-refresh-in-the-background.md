---
title: "ADR-012: Actualizar en segundo plano y no detener nunca una sesión"
description: El hook responde con lo que hay en el equipo, y una actualización se ejecuta en un proceso propio.
---

# ADR-012: Actualizar en segundo plano y no detener nunca una sesión

| Atributo | Valor |
| --- | --- |
| Estado | En vigor en `1.0.1` |
| Primera versión que lo muestra | `0.1.0`, publicada el 2026-12-27 ([changelog](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/CHANGELOG.md)); las esperas tras un fallo desde `0.2.0` |

## Contexto { #context }

Un hook se ejecuta antes de que un agente pueda trabajar. Un almacén puede ser lento, no
responder o no existir, y un agente puede iniciar muchas sesiones en un día.

## Decisión { #decision }

El hook lee solo la carpeta de Sharedgraph y termina siempre con `0`. Cuando la copia
falta o es vieja, inicia un `pull` que dura más que él. Tras un fallo, el siguiente
intento espera una hora, y después un día.

## Consecuencias { #consequences }

- Una sesión no espera a la red.
- La primera sesión en un proyecto no dice nada de su grafo. La siguiente sí.
- Una sesión puede empezar con un grafo que está a punto de sustituirse. Cada respuesta
  dice cuál usó.
- Un fallo es silencioso. `status` dice cuándo no se puede leer el almacén.

## Evidencia { #evidence }

-
  [`src/agents/session.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/agents/session.ts),
  [`src/agents/refresh.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/agents/refresh.ts),
  [`src/core/backoff.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/core/backoff.ts),
  [`hooks/hooks.json`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/hooks/hooks.json)
-
  [`main.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/cli/main.test.ts):
  "the hook exits 0 and prints nothing when something is wrong"
-
  [`session.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/agents/session.test.ts):
  "without a graph nothing is said, and a project without a copy is fetched"
-
  [`backoff.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/core/backoff.test.ts):
  "a failed refresh waits an hour, then a day, and a success ends the wait"
