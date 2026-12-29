---
title: "ADR-009: Firmar los metadatos con claves SSH"
description: Una firma sobre meta.json cubre todo el grafo, y ssh-keygen la hace y la comprueba.
---

# ADR-009: Firmar los metadatos con claves SSH

| Atributo | Valor |
| --- | --- |
| Estado | En vigor en `1.2.0` |
| Primera versión que lo muestra | `0.3.0`, publicada el 2026-12-28 ([changelog](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/CHANGELOG.md)) |

## Contexto { #context }

Una suma de comprobación muestra que un fichero está entero. No muestra quién lo hizo:
quien puede escribir en el almacén puede cambiar el fichero y la suma.

## Decisión { #decision }

`meta.json` se firma con `ssh-keygen`, en un espacio de nombres propio. Como contiene la
suma de comprobación de los demás ficheros, el proyecto y la fecha de la construcción,
una firma los cubre todos.

## Consecuencias { #consequences }

- La clave puede ser una que la persona ya tiene para Git, también una de un agente SSH.
- Sharedgraph no tiene criptografía propia, y no lee la clave.
- Hace falta OpenSSH 8.3 o posterior para firmar y para comprobar.
- La firma se puede comprobar antes de expandir el grafo.
- Una copia con el nombre de otro proyecto, o un grafo más viejo que alguien vuelve a
  poner, se puede advertir con lo que está firmado.

## Evidencia { #evidence }

-
  [`src/security/signatures.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/security/signatures.ts),
  [`src/storage/bundle.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/storage/bundle.ts)
-
  [`signatures.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/signatures.test.ts):
  "a signed graph is accepted from a trusted signer"
-
  [`signatures.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/signatures.test.ts):
  "a signed graph copied to another project is noticed"
-
  [`hardening.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/hardening.test.ts):
  "the signature is checked before anything of a graph is expanded"
