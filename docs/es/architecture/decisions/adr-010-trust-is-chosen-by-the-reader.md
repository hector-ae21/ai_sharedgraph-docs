---
title: "ADR-010: Quien lee elige en quién confiar"
description: Los firmantes solo se leen de la configuración del usuario, y un almacén solo puede hacer más estricta una política.
---

# ADR-010: Quien lee elige en quién confiar

| Atributo | Valor |
| --- | --- |
| Estado | En vigor en `1.2.0` |
| Primera versión que lo muestra | `0.3.0`, publicada el 2026-12-28 ([changelog](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/CHANGELOG.md)) |

## Contexto { #context }

Una lista de claves de confianza en el almacén sería fácil de compartir. También la
podría cambiar la misma persona de la que tiene que proteger la firma.

## Decisión { #decision }

Los firmantes están en el `config.yml` de cada usuario. Un almacén puede pedir `warn` o
`require`, y se aplica la más estricta de las dos políticas.

## Consecuencias { #consequences }

- Tomar el control de un almacén no basta para publicar un grafo que acepte quien lee
  con `require`.
- Cada persona que lee tiene que añadir a mano las claves públicas, y cambiarlas cuando
  cambia un firmante.
- Un almacén puede pedir firmas, y quien no tiene firmantes se queda entonces sin grafo
  hasta que añada uno.
- Quitar un firmante detiene también las copias que firmó, hasta que se descarguen otra
  vez.

## Evidencia { #evidence }

-
  [`src/security/signatures.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/security/signatures.ts),
  [`src/sync/local.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/local.ts),
  [`src/core/config.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/core/config.ts)
-
  [`signatures.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/signatures.test.ts):
  "the strictest of the policies of the user and of the store applies"
-
  [`hardening.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/hardening.test.ts):
  "under require, a copy that was not verified is not used"
