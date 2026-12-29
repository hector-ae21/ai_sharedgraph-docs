---
title: "UC-05 publishGraph()"
description: Especificación del caso de uso que comparte el último grafo construido en este equipo sin sustituir uno más nuevo.
---

# UC-05 `publishGraph()`

Lo que promete `sharedgraph publish`, turno a turno.

## Información del caso de uso { #use-case-information }

| Atributo | Valor |
| --- | --- |
| Identificador | UC-05 |
| Nombre | `publishGraph()` |
| Actor principal | Publicador del grafo |
| Objetivo | Que todos los que leen el almacén reciban este grafo |
| Precondición | Se hizo [UC-04](build-graph.md), y el almacén lista el proyecto |
| Poscondición de éxito | El almacén contiene este grafo, o uno que no es más viejo |
| Poscondición de fallo | El almacén queda como estaba |
| Comando | `sharedgraph publish` |

## Diagrama de especificación { #specification-diagram }

<div class="site-diagram" role="region" aria-label="Diagrama UML de especificación desplazable de publishGraph" tabindex="0" markdown>

![Diagrama de estados UML que especifica la conversación de publishGraph](../../../../assets/diagrams/uc-publish-graph.svg){ width="857" height="1024" }

</div>

[Abrir el código PlantUML](../../../../assets/diagrams/sources/uc-publish-graph.puml)

## Conversación detallada { #detailed-conversation }

| Turno | Parte | Intercambio |
| --- | --- | --- |
| 1 | Publicador del grafo | Ejecuta `publish` |
| 2 | Sharedgraph | Comprueba que el almacén lista o elige la rama del grafo |
| 3 | Sharedgraph | Busca secretos en el grafo, el informe y los metadatos |
| 4 | Sharedgraph | Firma los metadatos cuando hay una clave |
| 5 | Sharedgraph | Lee lo que el almacén contiene ahora y compara los commits |
| 6 | Almacén | Acepta el commit nuevo solo si el grafo sigue en la revisión que se leyó |

## Lo que cambia `--force` { #what-force-changes }

`--force` publica un grafo de una rama no elegida, y encima de uno más nuevo. No se salta el
escaneo de secretos, no sustituye un grafo de un formato más nuevo y no se salta la
firma que exige un almacén.

## Estados internos { #internal-states }

| Estado | Descripción | Responsabilidad |
| --- | --- | --- |
| `Checking` | Se conoce la última construcción | Rechazar un grafo de una rama no elegida |
| `Scanning` | Se lee el paquete | Detenerse ante un hallazgo que no esté permitido |
| `Signing` | Se firman los metadatos | Detenerse cuando el almacén exige una firma y no hay clave |
| `Comparing` | Se comparan los dos grafos | Conservar el más nuevo |
| `Pushing` | Se envía el lease | Comparar otra vez cuando alguien fue más rápido |

## Conexión con el contexto del operador { #connection-with-the-operator-context }

- `GRAPH_BUILT` → `publishGraph()` → `GRAPH_PUBLISHED`

| Salida | Significado |
| --- | --- |
| `0` | Publicado, o el almacén ya tenía este grafo o uno más nuevo. La salida dice cuál de los casos es |
| `1` | `store.conflict`, `secrets.found`, `signature.*`, `graph.version` o sin acceso |
| `3` | No se ha construido ningún grafo aquí (`graph.missing`) |

Un README que no se pudo actualizar es un aviso. El grafo ya está publicado entonces.

## Vocabulario { #vocabulary }

**Publicador del grafo** publica, fuerza.
**Sharedgraph** escanea, firma, compara, hace push.
**Almacén** acepta, rechaza.

## Referencias { #references }

- [Publicar y descargar](../../behavior/publishing-and-fetching.md),
  [el escaneo de secretos](../../behavior/the-secret-scan.md)
- [ADR-004](../../decisions/adr-004-one-commit-without-history-per-graph.md),
  [ADR-017](../../decisions/adr-017-every-graph-in-one-branch.md),
  [ADR-008](../../decisions/adr-008-scan-before-publishing.md)
- Código:
  [`src/cli/commands/publish.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/cli/commands/publish.ts),
  [`src/sync/publish.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/publish.ts)
