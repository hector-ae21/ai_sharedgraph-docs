---
title: La copia que responde
description: Cómo Sharedgraph 1.x encuentra el almacén de un proyecto, decide qué grafo responde y dice lo antiguo que es.
---

# La copia que responde

La guía [qué grafo se usa](../../guides/which-graph-is-used.md) muestra la salida. Esta
página da las reglas que hay detrás.

## Qué almacén { #which-store }

<div class="site-diagram" role="region" aria-label="Diagrama UML de actividad desplazable de cómo se encuentra un almacén" tabindex="0" markdown>

![Gana una entrada de config.yml; si no, se prueba el repositorio graphs del propietario y después el de cada grupo superior](../../../assets/diagrams/store-lookup.svg){ width="321" height="791" }

</div>

[Abrir el código PlantUML](../../../assets/diagrams/sources/store-lookup.puml)

- No encontrar un almacén es una respuesta, no un fallo. Sin él funcionan `build` y las
  preguntas sobre un grafo que se construyó aquí.
- Un repositorio privado y uno que no existe pueden parecer iguales desde fuera. Por eso
  la indicación nombra los dos casos.
- La búsqueda solo es un error cuando no respondió ninguna dirección (`store.offline`).

## Qué grafo { #which-graph }

<div class="site-diagram" role="region" aria-label="Diagrama UML de estados desplazable de la copia de un equipo" tabindex="0" markdown>

![Una copia se construye o se descarga; la construida sigue mientras incluya el commit publicado, y require rechaza la que no es de confianza](../../../assets/diagrams/local-copy-lifecycle.svg){ width="570" height="509" }

</div>

[Abrir el código PlantUML](../../../assets/diagrams/sources/local-copy-lifecycle.puml)

Un equipo tiene una copia actual para cada proyecto. El último grafo construido o
descargado pasa a ser la actual, con una excepción: `pull` conserva un grafo construido
aquí cuando es el publicado, o cuando el commit publicado está en su historial. Cuando
el clon no lo puede saber, gana el grafo publicado.

Una copia nueva va a una carpeta propia, y después un fichero pequeño apunta a ella. La
copia anterior se conserva una vuelta más, para que pueda terminar una pregunta que la
esté leyendo.

## Cuándo se actualiza { #when-it-is-refreshed }

| Momento | Qué ocurre |
| --- | --- |
| Una pregunta, con una copia | La copia responde como está. No se pregunta al almacén |
| Una pregunta, sin una copia | El grafo se descarga primero |
| `pull` | Se pregunta al almacén |
| Empieza una sesión | Se ejecuta un `pull` en segundo plano cuando la última comprobación fue hace más de una hora. Consulta [sesiones](sessions-and-mcp.md) |

## Cómo se dice la antigüedad { #how-age-is-told }

Una pregunta cuenta los commits entre el grafo y `HEAD`, y lista los ficheros que
cambiaron, confirmados o no. Esos ficheros se leen como texto y no del grafo.

| Situación | Una pregunta | `status` |
| --- | --- | --- |
| El grafo es de `HEAD` | Dice el commit | Código de salida 0 |
| Con retraso | Dice cuántos commits, y cuántos ficheros cambiados se leyeron como texto | Código de salida 3 |
| El commit no está en este clon | Lo dice | Código de salida 3 |
| Sin grafo | Falla con `graph.missing`, código de salida 3 | Código de salida 3, y un siguiente paso |

## Evidencia { #evidence }

-
  [`src/storage/resolve.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/storage/resolve.ts),
  [`src/storage/not-found.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/storage/not-found.ts),
  [`src/sync/pull.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/pull.ts),
  [`src/sync/local.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/local.ts),
  [`src/cli/commands/status.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/cli/commands/status.ts)
-
  [`git-store.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/storage/git-store.test.ts):
  "the store of a project comes from config.yml or the graphs repository"
-
  [`git-store.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/storage/git-store.test.ts):
  "the store is looked for over the protocol of the project remote first"
-
  [`work.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/work.test.ts):
  "a local build stays until the store has a graph that it does not include"
-
  [`defects.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/defects.test.ts):
  "the graph built here and then published is not fetched again"
-
  [`calls.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/query/calls.test.ts):
  "files changed since the graph are read from the text and the answer says how far behind"
-
  [`usability.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/cli/usability.test.ts):
  "status with no graph names the one next step"
