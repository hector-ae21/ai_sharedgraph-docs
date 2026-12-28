---
title: "ADR-005: Siempre una construcción completa"
description: Sharedgraph no usa los modos incrementales de un motor.
---

# ADR-005: Siempre una construcción completa

| Atributo | Valor |
| --- | --- |
| Estado | En vigor en `1.0.1` |
| Primera versión que lo muestra | `0.1.0`, publicada el 2026-12-27 ([changelog](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/CHANGELOG.md)) |
| Motivo | Escrito en el [README](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/README.md#keeping-graphs-up-to-date) |

## Contexto { #context }

Un motor puede actualizar un grafo anterior con los ficheros que cambiaron. Según el
README, los modos incrementales de graphify 0.9.134 conservan o pierden aristas en
comparación con una construcción completa.

## Decisión { #decision }

Cada construcción empieza de cero. No se da al motor el grafo anterior.

## Consecuencias { #consequences }

- El grafo depende del commit, del motor y de los ajustes, y no de lo que se construyó
  antes.
- Dos equipos con la misma versión del motor pueden comparar sus grafos.
- Un cambio pequeño cuesta una construcción entera. `sync` lo limita construyendo solo
  los proyectos cuya rama se movió, y dos a la vez.

## Evidencia { #evidence }

-
  [`src/engines/graphify.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/engines/graphify.ts),
  [`src/sync/build.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/build.ts)
-
  [`sync.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/sync.test.ts):
  "the same graph gives the same checksum"
-
  [`store.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/store.test.ts):
  "sync publishes what moved and nothing else"
