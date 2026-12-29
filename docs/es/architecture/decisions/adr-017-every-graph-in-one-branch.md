---
title: "ADR-017: Todos los grafos en una rama"
description: Un almacén guarda todos sus grafos en una rama sin historial, con una carpeta por proyecto y rama.
---

# ADR-017: Todos los grafos en una rama

| Atributo | Valor |
| --- | --- |
| Estado | En vigor en `1.1.0` |
| Primera versión que lo muestra | `1.1.0` ([changelog](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/CHANGELOG.md)) |
| Sustituye | [ADR-004](adr-004-one-commit-without-history-per-graph.md), en los almacenes con `layout: folders` |

## Contexto { #context }

Un grafo de cada rama protegida de cada proyecto necesitaría muchas ramas en el almacén. La lista
de ramas del almacén crecería con las ramas de todos los proyectos, y los nombres de rama de dos
proyectos tendrían que compartir un mismo espacio de nombres.

## Decisión { #decision }

Un almacén con `layout: folders` guarda todos los grafos en la rama `graphs`, en
`<project folder>/<branch folder>/`. La rama es un commit sin padre. Una publicación sustituye la
carpeta de un grafo sobre el árbol que leyó, y hace push con un lease. Cuando se rechaza el push,
vuelve a leer la rama y, mientras su carpeta esté como esperaba, lo intenta otra vez.

## Consecuencias { #consequences }

- Quienes publican grafos distintos no se deshacen el trabajo.
- Cuando el servidor permite la clonación parcial, leer o publicar un grafo no transfiere los
  grafos de los demás. Cuando no la permite, se descarga la rama entera, hasta 1 GiB.
- Publicar no escribe en `main`: el README lista los proyectos y enlaza sus carpetas.
- Un almacén sigue sin guardar grafos anteriores.
- Las versiones 1.0.x rechazan un almacén así. Un almacén sin `layout` funciona como dice ADR-004.
- Una regla de rama protegida que prohíba los push forzados en `graphs` prohíbe también publicar.

## Evidencia { #evidence }

-
  [`src/storage/folders.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/storage/folders.ts),
  [`src/storage/layout.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/storage/layout.ts),
  [`src/storage/migrate.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/storage/migrate.ts)
-
  [`folders.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/storage/folders.test.ts): "publishers in two processes all succeed"
-
  [`folders.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/storage/folders.test.ts): "one folder of a store of 200 projects is pushed without the others"
-
  [`migrate.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/storage/migrate.test.ts): "a store is moved to folders byte for byte, once"
