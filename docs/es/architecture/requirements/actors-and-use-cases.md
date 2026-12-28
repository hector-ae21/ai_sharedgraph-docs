---
title: Actores y casos de uso
description: Los roles que usan Sharedgraph 1.x y los doce casos de uso que responden a sus objetivos.
---

# Actores y casos de uso

Un rol no es una persona. Una persona puede tenerlos todos, y una tarea programada puede
tener el rol del publicador.

## Actores { #actors }

| Actor | Objetivo |
| --- | --- |
| Desarrollador | Saber quién llama a qué en el código de un proyecto |
| Agente de programación | Lo mismo, dentro de una sesión |
| Publicador del grafo | Construir un grafo y compartirlo |
| Responsable del almacén | Decidir qué proyectos lista un almacén y con qué reglas |
| Tarea programada | Mantener los grafos de un almacén en la punta de sus ramas |
| Almacén | Actor secundario: un servidor Git que acepta o rechaza cada push |
| Motor | Actor secundario: extrae el grafo |

## Preguntar { #asking }

<div class="site-diagram" role="region" aria-label="Diagrama de casos de uso UML desplazable de las preguntas" tabindex="0" markdown>

![El desarrollador inicia pullGraph, queryCode y analyzeImpact; el agente de programación inicia startSession y serveTools](../../../assets/diagrams/asking-use-cases.svg){ width="614" height="420" }

</div>

[Abrir el código PlantUML](../../../assets/diagrams/sources/asking-use-cases.puml)

`pullGraph()` extiende las preguntas: se ejecuta cuando no hay copia. Al empezar una
sesión se ejecuta en segundo plano y nadie lo espera.

## Mantener un almacén { #keeping-a-store }

<div class="site-diagram" role="region" aria-label="Diagrama de casos de uso UML desplazable de mantener un almacén" tabindex="0" markdown>

![El responsable del almacén crea, lista y verifica; el publicador construye y publica; la tarea programada ejecuta syncStore, que incluye ambos](../../../assets/diagrams/store-use-cases.svg){ width="585" height="629" }

</div>

[Abrir el código PlantUML](../../../assets/diagrams/sources/store-use-cases.puml)

`syncStore()` incluye construir y publicar. Antes decide qué proyectos lo necesitan.

## Catálogo { #catalog }

| Caso de uso | Comando | Contacta con el almacén | Escribe en él |
| --- | --- | --- | --- |
| [UC-01](use-cases/install-agents.md) `installAgents()` | `setup`, `uninstall` | No | No |
| [UC-02](use-cases/create-store.md) `createStore()` | `init` | Sí | Sí |
| [UC-03](use-cases/list-projects.md) `listProjects()` | `add`, `remove`, `group` | Sí | Sí |
| [UC-04](use-cases/build-graph.md) `buildGraph()` | `build` | Para leer los ajustes | No |
| [UC-05](use-cases/publish-graph.md) `publishGraph()` | `publish` | Sí | Sí |
| [UC-06](use-cases/sync-store.md) `syncStore()` | `sync` | Sí | Sí |
| [UC-07](use-cases/pull-graph.md) `pullGraph()` | `pull` | Sí | No |
| [UC-08](use-cases/query-code.md) `queryCode()` | `callers`, `calls`, `path` | Solo sin una copia | No |
| [UC-09](use-cases/analyze-impact.md) `analyzeImpact()` | `impact` | Sin una copia, o con `--group` | No |
| [UC-10](use-cases/verify-store.md) `verifyStore()` | `verify` | Sí | No |
| [UC-11](use-cases/start-session.md) `startSession()` | `hook session-start` | Solo en segundo plano | No |
| [UC-12](use-cases/serve-tools.md) `serveTools()` | `mcp` | Como el comando que hay tras la herramienta | No |

Los nombres son los de esta documentación.

## Comandos sin especificación { #commands-without-a-specification }

`status` y `doctor` informan y no cambian nada. `stats` lee los
[recuentos locales](../../reference/configuration.md#local-counts), `site` escribe una
[página estática](../../guides/static-site.md) y `measure` ejecuta la
[comparación](../../measurements/method.md) que hay tras las mediciones publicadas. La
página de [comandos](../../reference/commands.md) los describe.
