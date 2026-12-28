---
title: "ADR-002: Construir desde la exportación de un commit"
description: El motor lee un archivo de un commit y nunca el árbol de trabajo del usuario.
---

# ADR-002: Construir desde la exportación de un commit

| Atributo | Valor |
| --- | --- |
| Estado | En vigor en `1.0.1` |
| Primera versión que lo muestra | `0.1.0`, publicada el 2026-12-27 ([changelog](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/CHANGELOG.md)) |

## Contexto { #context }

Un árbol de trabajo tiene cambios sin confirmar, ficheros ignorados y carpetas de
dependencias. Su grafo no se puede nombrar con un commit, y dos personas no obtendrían
el mismo.

## Decisión { #decision }

`build` exporta el commit actual con `git archive` a una carpeta propia, sin los filtros
del repositorio, y da esa carpeta al motor.

## Consecuencias { #consequences }

- Un grafo es exactamente de un commit, y cada respuesta puede nombrarlo.
- Lo que no está confirmado no está en el grafo. Las preguntas
  [leen esos ficheros como texto](adr-006-join-the-graph-with-the-text.md).
- No se ejecuta ningún programa que configure el proyecto. Los ficheros de Git LFS o
  git-crypt llegan al motor como están almacenados.
- Un clon parcial hay que completarlo antes de construir.
- El mismo código da los mismos bytes, sea cual sea el sistema.

## Evidencia { #evidence }

-
  [`src/sync/build.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/build.ts),
  [`src/sync/tar.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/tar.ts)
-
  [`sync.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/sync.test.ts):
  "a build exports the commit and leaves the project as it was"
-
  [`sync.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/sync.test.ts):
  "the same graph gives the same checksum"
-
  [`content.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/content.test.ts):
  "a build never runs a filter of the repository"
