---
title: "UC-07 pullGraph()"
description: Especificación del caso de uso que trae a este equipo el grafo publicado de un proyecto y lo comprueba.
---

# UC-07 `pullGraph()`

Lo que promete `sharedgraph pull`, turno a turno.

## Información del caso de uso { #use-case-information }

| Atributo | Valor |
| --- | --- |
| Identificador | UC-07 |
| Nombre | `pullGraph()` |
| Actor principal | Desarrollador |
| Objetivo | Una copia comprobada del grafo publicado |
| Precondición | Git puede leer el almacén desde este equipo |
| Poscondición de éxito | La copia que responde es el grafo publicado, o una construcción de este equipo que lo incluye |
| Poscondición de fallo | La copia que había se conserva |
| Comando | `sharedgraph pull` |

## Diagrama de especificación { #specification-diagram }

<div class="site-diagram" role="region" aria-label="Diagrama UML de especificación desplazable de pullGraph" tabindex="0" markdown>

![Diagrama de estados UML que especifica la conversación de pullGraph](../../../../assets/diagrams/uc-pull-graph.svg){ width="832" height="1009" }

</div>

[Abrir el código PlantUML](../../../../assets/diagrams/sources/uc-pull-graph.puml)

## Conversación detallada { #detailed-conversation }

| Turno | Parte | Intercambio |
| --- | --- | --- |
| 1 | Desarrollador | Ejecuta `pull`, o hace una pregunta cuando no hay copia |
| 2 | Sharedgraph | Encuentra el almacén |
| 3 | Sharedgraph | Compara la revisión publicada con la copia |
| 4 | Almacén | Envía los ficheros del grafo, o de cada rama publicada |
| 5 | Sharedgraph | Comprueba los metadatos y la firma, y después los ficheros |
| 6 | Sharedgraph | Pone el grafo en una carpeta nueva y apunta a ella |

## Muchos proyectos a la vez { #many-projects-at-once }

`pull --under <folder>` busca clones debajo de una carpeta, como mucho seis niveles
hacia abajo, y descarga cuatro a la vez. No entra en `node_modules`, `vendor`, `.git` ni
en un clon que esté dentro de otro. Un fallo se lista y no detiene al resto.

## Estados internos { #internal-states }

| Estado | Descripción | Responsabilidad |
| --- | --- | --- |
| `Locating` | Se busca el almacén | Decir cómo nombrarlo cuando no se encuentra ninguno |
| `Comparing` | Se conocen los dos grafos | Conservar una construcción que incluya el commit publicado |
| `Fetching` | Llega el commit | Detenerse en los límites de tamaño y de tiempo |
| `Checking` | El paquete está en una carpeta temporal | Comprobar la firma antes de expandir nada |
| `Installing` | Se renombra la carpeta | No cambiar nunca la carpeta de otra copia |

## Conexión con el contexto del operador { #connection-with-the-operator-context }

- `GRAPH_PUBLISHED` → `pullGraph()` → `GRAPH_HELD`

| Salida | Significado |
| --- | --- |
| `0` | La copia está al día |
| `1` | `store.*`, `graph.corrupt`, `graph.version`, `signature.*` o `lock.busy` |
| `3` | No hay ningún grafo publicado para este proyecto, o es de una dirección antigua |

## Vocabulario { #vocabulary }

**Desarrollador** descarga.
**Sharedgraph** encuentra, compara, comprueba, instala.
**Almacén** envía.

## Referencias { #references }

-
  [Publicar y descargar](../../behavior/publishing-and-fetching.md#what-is-checked-on-the-way-in)
- [La copia que responde](../../behavior/the-copy-that-answers.md)
- Código:
  [`src/cli/commands/pull.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/cli/commands/pull.ts),
  [`src/sync/pull.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/pull.ts),
  [`src/cli/under.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/cli/under.ts)
