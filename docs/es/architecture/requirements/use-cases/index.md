---
title: Especificaciones de casos de uso
description: Los doce casos de uso de Sharedgraph 1.x, cada uno especificado como una conversación con sus precondiciones, sus estados y sus salidas.
---

# Especificaciones de casos de uso

Cada página tiene las mismas partes: una tabla con los datos, un diagrama de la
conversación, los turnos, los estados internos y los estados del
[contexto del operador](../operator-context.md) en los que puede terminar.

| Caso de uso | Actor principal | Termina en |
| --- | --- | --- |
| [UC-01](install-agents.md) `installAgents()` | Desarrollador | `AGENTS_READY` |
| [UC-02](create-store.md) `createStore()` | Responsable del almacén | `STORE_READY` |
| [UC-03](list-projects.md) `listProjects()` | Responsable del almacén | `PROJECT_LISTED` |
| [UC-04](build-graph.md) `buildGraph()` | Publicador del grafo | `GRAPH_BUILT` |
| [UC-05](publish-graph.md) `publishGraph()` | Publicador del grafo | `GRAPH_PUBLISHED` |
| [UC-06](sync-store.md) `syncStore()` | Tarea programada | `GRAPH_PUBLISHED` |
| [UC-07](pull-graph.md) `pullGraph()` | Desarrollador | `GRAPH_HELD` |
| [UC-08](query-code.md) `queryCode()` | Desarrollador | `ANSWER_GIVEN` |
| [UC-09](analyze-impact.md) `analyzeImpact()` | Desarrollador | `ANSWER_GIVEN` |
| [UC-10](verify-store.md) `verifyStore()` | Responsable del almacén | `STORE_VERIFIED` |
| [UC-11](start-session.md) `startSession()` | Agente de programación | `SESSION_INFORMED` |
| [UC-12](serve-tools.md) `serveTools()` | Agente de programación | `ANSWER_GIVEN` |

## Cómo leer los diagramas { #how-to-read-the-diagrams }

- Cada flecha dentro de la caja grande es un turno. La nota dice quién actúa, en
  negrita.
- Las cajas pequeñas son los estados internos, en el orden de la tabla de la página.
- Una flecha que sale de la caja termina en un estado del contexto del operador. Una
  naranja es el final cuando no se alcanzó el objetivo.

## Códigos de salida { #exit-codes }

Un uso incorrecto termina con `2`, un grafo que falta o está desactualizado con `3` y
cualquier otro fallo con `1`. La regla está en
[`src/core/errors.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/core/errors.ts),
y el significado de cada código en
[códigos de salida](../../../reference/exit-codes.md). `hook session-start` termina
siempre con `0`.
