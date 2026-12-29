---
title: "UC-03 listProjects()"
description: Especificación del caso de uso que añade y quita proyectos de un almacén y los reúne en grupos.
---

# UC-03 `listProjects()`

Lo que prometen `sharedgraph add`, `sharedgraph remove` y `sharedgraph group`, turno a
turno.

## Información del caso de uso { #use-case-information }

| Atributo | Valor |
| --- | --- |
| Identificador | UC-03 |
| Nombre | `listProjects()` |
| Actor principal | Responsable del almacén |
| Objetivo | Que el almacén diga qué proyectos contiene y con qué ajustes |
| Precondición | Se conoce un almacén para el propietario del proyecto |
| Poscondición de éxito | Un commit en `main` contiene el cambio, y el README lo muestra |
| Poscondición de fallo | `sharedgraph.yml` queda como estaba |
| Comando | `sharedgraph add`, `sharedgraph remove`, `sharedgraph group` |

## Diagrama de especificación { #specification-diagram }

<div class="site-diagram" role="region" aria-label="Diagrama UML de especificación desplazable de listProjects" tabindex="0" markdown>

![Diagrama de estados UML que especifica la conversación de listProjects](../../../../assets/diagrams/uc-list-projects.svg){ width="742" height="873" }

</div>

[Abrir el código PlantUML](../../../../assets/diagrams/sources/uc-list-projects.puml)

## Conversación detallada { #detailed-conversation }

| Turno | Parte | Intercambio |
| --- | --- | --- |
| 1 | Responsable del almacén | Nombra el proyecto, y su rama, modelo o exclusiones cuando no le sirven los valores por defecto |
| 2 | Sharedgraph | Lee `sharedgraph.yml` y la revisión que tiene |
| 3 | Sharedgraph | Pregunta al remoto del proyecto por su rama por defecto, cuando no se dio ninguna |
| 4 | Sharedgraph | Edita el documento y conserva sus comentarios y el orden de sus claves |
| 5 | Sharedgraph | Hace push del commit, salvo que el fichero haya cambiado desde que se leyó |

## Quitar un proyecto { #removing-a-project }

`remove` quita el proyecto de la lista y de sus grupos, y después elimina sus grafos.
`--keep-graph` los deja, y `--branch` elimina un grafo y conserva el proyecto. Un grafo se elimina
solo cuando sigue en la revisión que se leyó.

## Dos personas a la vez { #two-people-at-once }

Un commit que otra persona subió a `main` se conserva: el cambio se vuelve a hacer
encima. Cuando ese commit cambió el propio `sharedgraph.yml`, el comando se detiene con
`store.conflict`, así que nadie pierde una edición.

## Estados internos { #internal-states }

| Estado | Descripción | Responsabilidad |
| --- | --- | --- |
| `Reading` | Se lee la lista | Guardar la revisión para la comparación |
| `Checking` | Se compara el nombre | Rechazar un nombre que tiene otro proyecto |
| `Editing` | Se cambia el documento | Tocar solo las claves que cambian |
| `Pushing` | Se envía el commit | No forzar nunca el push de `main` |

## Conexión con el contexto del operador { #connection-with-the-operator-context }

- `STORE_READY` → `listProjects()` → `PROJECT_LISTED`

| Salida | Significado |
| --- | --- |
| `0` | La lista dice lo que se pidió |
| `1` | `project.unknown`, `config.invalid`, `store.conflict` o sin acceso |
| `2` | Una opción incorrecta, o un grupo que no existe |

## Vocabulario { #vocabulary }

**Responsable del almacén** añade, quita, agrupa.
**Sharedgraph** lee, compara, edita, hace push.

## Referencias { #references }

- [Quitar un proyecto o un grafo](../../../guides/remove-a-project.md),
  [grupos e impacto](../../../guides/groups-and-impact.md)
- [`sharedgraph.yml`](../../../reference/configuration.md#sharedgraph-yml)
- Código:
  [`src/cli/commands/add.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/cli/commands/add.ts),
  [`src/cli/commands/remove.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/cli/commands/remove.ts),
  [`src/cli/commands/group.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/cli/commands/group.ts),
  [`src/core/config.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/core/config.ts)
