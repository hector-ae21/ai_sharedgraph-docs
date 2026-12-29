---
title: "ADR-008: Buscar secretos antes de publicar"
description: Un grafo con un hallazgo no sale del equipo, y los tokens conocidos no se pueden permitir.
---

# ADR-008: Buscar secretos antes de publicar

| Atributo | Valor |
| --- | --- |
| Estado | En vigor en `1.1.0` |
| Primera versión que lo muestra | `0.3.0`, publicada el 2026-12-28 ([changelog](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/CHANGELOG.md)) |

## Contexto { #context }

Un grafo contiene nombres y, con algunos motores, comentarios y otro texto. Un secreto
que está en el código puede acabar en el grafo, y un almacén puede tener más lectores
que el proyecto.

## Decisión { #decision }

`publish` y `sync` escanean el paquete antes de enviarlo. Un hallazgo detiene la
publicación, también con `--force`. Una clave privada o un token conocido no se pueden
permitir. Las demás clases se permiten una a una en el almacén, con una huella del
lugar.

## Consecuencias { #consequences }

- La única salida para un token real es quitarlo del proyecto y revocarlo.
- Quien puede escribir en el almacén puede permitir un hallazgo, y el commit lo muestra.
- Una huella es de un lugar. Un valor nuevo allí no se advierte.
- Un secreto sin una forma conocida, con un nombre que no dice nada, no se encuentra. El
  escaneo es una red y no una prueba.
- Quien descarga un grafo publicado no lo escanea. `verify` lo hace cuando se pide.

## Evidencia { #evidence }

-
  [`src/security/secrets.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/security/secrets.ts),
  [`src/sync/publish.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/publish.ts)
-
  [`secrets.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/secrets.test.ts):
  "known keys and tokens are found by kind and cannot be allowed"
-
  [`secrets.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/secrets.test.ts):
  "a graph with a secret is not published until the place is allowed"
