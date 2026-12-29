---
title: "ADR-006: Unir el grafo con el texto de la copia de trabajo"
description: Una respuesta usa el grafo de un commit y los ficheros como están ahora.
---

# ADR-006: Unir el grafo con el texto de la copia de trabajo

| Atributo | Valor |
| --- | --- |
| Estado | En vigor en `1.2.0` |
| Primera versión que lo muestra | `0.1.0`, publicada el 2026-12-27 ([changelog](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/CHANGELOG.md)) |

## Contexto { #context }

Un grafo es de un commit, y quien pregunta suele estar unos commits por delante, con
ficheros sin confirmar. Además, a un motor se le escapan llamadas que están en el texto.

## Decisión { #decision }

`callers`, `calls`, `path` e `impact` leen el grafo y la copia de trabajo. Un fichero
que cambió desde el grafo se lee solo como texto. Una llamada encontrada en el texto
recibe una definición por lo que hay delante de ella, sus importaciones y los tipos
declarados. Cuando eso no basta, se lista como sin resolver.

## Consecuencias { #consequences }

- Un grafo viejo sigue dando una respuesta útil, y la respuesta dice lo viejo que es.
- Una pregunta necesita un clon del proyecto. El grafo solo no basta.
- La respuesta puede contener llamadas que no encontró ningún motor, y dice de dónde es
  cada una.
- Cada lenguaje necesita reglas propias para leer su texto, así que no son igual de
  buenas en todos.
- Lo que no se puede situar se muestra y no se adivina.

## Evidencia { #evidence }

-
  [`src/query/search.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/query/search.ts),
  [`src/query/assign.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/query/assign.ts),
  [`src/query/source.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/query/source.ts)
-
  [`calls.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/query/calls.test.ts):
  "callers joins the graph with the text and leaves out comments, strings and tests"
-
  [`calls.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/query/calls.test.ts):
  "files changed since the graph are read from the text and the answer says how far behind"
