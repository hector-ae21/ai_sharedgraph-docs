---
title: "ADR-004: Un commit sin historial para cada grafo"
description: Una publicación sustituye la rama de un grafo por un commit que no tiene padre, con un lease.
---

# ADR-004: Un commit sin historial para cada grafo

| Atributo | Valor |
| --- | --- |
| Estado | En vigor en `1.1.0` en los almacenes sin `layout`; en los demás la sustituye [ADR-017](adr-017-every-graph-in-one-branch.md) |
| Primera versión que lo muestra | `0.1.0`, publicada el 2026-12-27 ([changelog](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/CHANGELOG.md)) |

## Contexto { #context }

Un grafo es un fichero comprimido que cambia entero. Una rama que guardara todas las
versiones crecería con cada publicación, y cargaría con ella todo el que descarga.

## Decisión { #decision }

Cada grafo tiene una rama con un solo commit sin padre. Una publicación lo sustituye,
con un push que nombra la revisión que espera encontrar.

## Consecuencias { #consequences }

- Una descarga trae un grafo y nada más.
- Un almacén no guarda ningún grafo anterior. Para recuperar uno, construye otra vez ese
  commit.
- Los commits sustituidos siguen en el servidor hasta que los limpie. Eso lo decide el
  servidor.
- Un push que ocultaría el grafo de otra persona se rechaza, y los dos grafos se
  [comparan otra vez](../behavior/publishing-and-fetching.md#two-publishers-at-once).
- Una regla de rama protegida que prohíba los push forzados en `graph/*` prohíbe también
  publicar.

## Evidencia { #evidence }

-
  [`src/storage/git-store.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/storage/git-store.ts),
  [`src/sync/publish.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/publish.ts)
-
  [`sync.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/sync.test.ts):
  "a publication over an unexpected revision is a conflict"
-
  [`sync.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/sync.test.ts):
  "two publishers at once leave the newer graph"
-
  [`content.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/content.test.ts):
  "a graph branch is fetched without its history"
