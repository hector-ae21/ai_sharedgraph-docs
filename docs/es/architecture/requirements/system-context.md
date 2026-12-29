---
title: Contexto del sistema
description: Quién inicia Sharedgraph, a través de qué interfaz, y qué lee, inicia y contacta.
---

# Contexto del sistema

<div class="site-diagram" role="region" aria-label="Diagrama UML de contexto del sistema desplazable" tabindex="0" markdown>

![Personas, agentes y una tarea programada inician Sharedgraph, que lee un clon, inicia un motor y usa un servidor Git](../../../assets/diagrams/system-context.svg){ width="773" height="464" }

</div>

[Abrir el código PlantUML](../../../assets/diagrams/sources/system-context.puml)

## Vecinos { #neighbors }

| Vecino | Relación |
| --- | --- |
| Clon de un proyecto | Se lee con Git y como ficheros. Nunca se escribe. |
| Motor | Un programa aparte, que se inicia solo para construir. Recibe una carpeta de código y devuelve un grafo. |
| Almacén | Un repositorio Git. Lo lee quien pregunta y lo escribe quien publica. |
| Repositorios de los proyectos | Los contacta `sync`, que los copia, y `add`, que pregunta por la rama por defecto. |
| Modelo | Lo contacta el motor, nunca Sharedgraph, y solo cuando lo permite la [política de modelos](../../guides/privacy-and-models.md). |
| Registro de npm, releases de GitHub y registros de imágenes | Distribuyen el programa. No se contactan al ejecutar. |
| Registro MCP | Lista el servidor MCP. No se contacta al ejecutar. |

## Interfaces { #interfaces }

| Interfaz | Ofrece | Escribe en el almacén |
| --- | --- | --- |
| Línea de comandos | Todos los [comandos](../../reference/commands.md) | `init`, `add`, `remove`, `group`, `publish`, `sync` |
| Hook de sesión | Unas líneas al empezar una sesión, con `hook session-start` | Nunca |
| Servidor MCP | Las [herramientas](../../reference/mcp-tools.md) `callers`, `calls`, `path`, `impact` y `status` | Nunca |
| Biblioteca | Lectores de `sharedgraph.yml` y de direcciones de proyectos, y los tipos | Nunca |
| Página estática | Una [página](../../guides/static-site.md) con los nombres de un almacén | Nunca |

La biblioteca es lo que exporta
[`src/index.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/index.ts).

## Una identidad por proyecto { #one-identity-for-each-project }

Un proyecto se conoce por la dirección de su remoto `origin`. Todas las formas de la
misma dirección dan la misma clave, así que un clon por SSH y uno por HTTPS comparten el
grafo. Un clon sin ese remoto, o sin ningún commit, no es un proyecto. Las reglas están
en
[`src/core/project.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/core/project.ts).
