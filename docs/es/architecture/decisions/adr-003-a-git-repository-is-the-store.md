---
title: "ADR-003: El almacén es un repositorio Git"
description: Los grafos se comparten en un repositorio normal, sin un servidor ni cuentas de Sharedgraph.
---

# ADR-003: El almacén es un repositorio Git

| Atributo | Valor |
| --- | --- |
| Estado | En vigor en `1.1.0` |
| Primera versión que lo muestra | `0.1.0`, publicada el 2026-12-27 ([changelog](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/CHANGELOG.md)) |

## Contexto { #context }

Un grafo compartido necesita un lugar, una dirección y alguien que decida quién puede
leerlo. Quienes comparten código ya tienen las tres cosas para sus repositorios.

## Decisión { #decision }

Un almacén es un repositorio Git. Lista sus proyectos en `sharedgraph.yml` y contiene
sus grafos, organizados como dice
[ADR-004](adr-004-one-commit-without-history-per-graph.md) o
[ADR-017](adr-017-every-graph-in-one-branch.md). Sin otros ajustes, el almacén de un proyecto es el repositorio
`graphs` de su propietario.

## Consecuencias { #consequences }

- No hay nada que ejecutar ni que alojar. Basta el inicio de sesión de Git que una
  persona ya tiene.
- Quién puede leer y escribir se decide en el servidor Git, para todo el almacén. No se
  puede decidir para un solo grafo.
- Alguien que no puede leer un proyecto puede leer los nombres de su grafo cuando puede
  leer el almacén.
- Dos publicadores se distinguen con lo que ofrece Git: un push con un
  [lease](adr-004-one-commit-without-history-per-graph.md).
- Un almacén privado y uno que no existe parecen iguales desde fuera.

## Evidencia { #evidence }

-
  [`src/storage/git-store.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/storage/git-store.ts),
  [`src/storage/resolve.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/storage/resolve.ts),
  [`src/types/store.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/types/store.ts)
-
  [`git-store.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/storage/git-store.test.ts):
  "a new store has its configuration and a README"
-
  [`git-store.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/storage/git-store.test.ts):
  "the store of a project comes from config.yml or the graphs repository"
