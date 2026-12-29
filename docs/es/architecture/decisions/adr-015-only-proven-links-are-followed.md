---
title: "ADR-015: Solo se siguen los enlaces probados entre proyectos"
description: Un uso en otro proyecto cuenta como afectado solo cuando el grafo escribe el nombre completo.
---

# ADR-015: Solo se siguen los enlaces probados entre proyectos

| Atributo | Valor |
| --- | --- |
| Estado | En vigor en `1.1.0` |
| Primera versión que lo muestra | `0.5.0`, publicada el 2026-12-28 ([changelog](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/CHANGELOG.md)) |

## Contexto { #context }

Cada grafo se construye por separado. Según el
[README](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/README.md#impact-and-groups),
graphify 0.9.134 no registra ninguna llamada a otro paquete. Un nombre como `parse`
puede estar en todos los proyectos de un grupo.

## Decisión { #decision }

`impact --group` da tres listas. Un uso que escribe el nombre completo está probado, y
se sigue a quienes lo llaman allí. Un uso del mismo nombre se lista aparte y no se
sigue. Un fichero que importa un paquete se lista sin nombres.

## Consecuencias { #consequences }

- Se puede confiar en que lo que está en la primera lista trata de este código.
- En un lenguaje cuyos grafos no escriben nombres completos, la primera lista está
  vacía, y las otras dos son pistas.
- Una respuesta sin enlaces no es una promesa de que nada se vea afectado.
- Un enlace dice que el nombre se usa allí, y no que se llame.

## Evidencia { #evidence }

-
  [`src/query/links.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/query/links.ts),
  [`src/query/impact.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/query/impact.ts)
-
  [`impact.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/query/impact.test.ts):
  "the same name alone stays apart, is not followed, and package imports are said"
-
  [`impact.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/query/impact.test.ts):
  "a PHP class imported under a prefix of the project is proven and followed"
