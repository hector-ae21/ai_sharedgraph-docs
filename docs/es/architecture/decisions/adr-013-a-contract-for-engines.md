---
title: "ADR-013: Un contrato para los motores y versiones fijas"
description: Un motor es un programa aparte detrás de una interfaz pequeña, y solo se aceptan versiones que se probaron.
---

# ADR-013: Un contrato para los motores y versiones fijas

| Atributo | Valor |
| --- | --- |
| Estado | En vigor en `1.3.0` |
| Primera versión que lo muestra | `0.6.0`, publicada el 2026-12-28 ([changelog](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/CHANGELOG.md)) |

## Contexto { #context }

Extraer un grafo es el trabajo de otros proyectos, que cambian por su cuenta. Las
preguntas necesitan una estructura con la que puedan contar.

## Decisión { #decision }

Un adaptador detecta el programa, dice qué versiones admite y convierte una carpeta en
un grafo con una [estructura documentada](../../reference/graph-format.md#graphjson).
Una batería de pruebas comprueba cada adaptador. Se rechaza una versión que no se probó.

## Consecuencias { #consequences }

- Se pudo añadir un segundo motor sin cambiar el formato ni las preguntas.
- Actualizar un motor puede necesitar antes una actualización de Sharedgraph.
- No se promete lo que encuentra un motor. Dos motores dan grafos distintos del mismo
  commit.
- Un motor sin modelo rechaza un proyecto que nombra uno.
- La batería se ejecuta con los programas reales solo cuando una variable los nombra. Si
  no, se ejecuta con un adaptador pequeño de las pruebas.

## Evidencia { #evidence }

-
  [`src/types/engine.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/types/engine.ts),
  [`src/engines/index.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/engines/index.ts),
  [`docs/adding-an-engine.md`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/docs/adding-an-engine.md),
  [`test/engines/contract.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/engines/contract.ts)
-
  [`graphify.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/engines/graphify.test.ts):
  "other models and versions are refused"
-
  [`codebase-memory.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/engines/codebase-memory.test.ts):
  "it is chosen by its id, and no other version is taken"
