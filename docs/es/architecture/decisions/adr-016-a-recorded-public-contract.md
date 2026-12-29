---
title: "ADR-016: Un contrato público registrado"
description: Lo que 1.x promete conservar es un fichero, y una prueba falla cuando el código deja de coincidir con él.
---

# ADR-016: Un contrato público registrado

| Atributo | Valor |
| --- | --- |
| Estado | En vigor en `1.3.0` |
| Primera versión que lo muestra | `1.0.0`, publicada el 2026-12-28 ([changelog](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/CHANGELOG.md)) |

## Contexto { #context }

Los scripts y las tareas programadas usan los comandos, los códigos y los ficheros.
Varios equipos con versiones distintas leen el mismo almacén.

## Decisión { #decision }

Los comandos, las opciones, los códigos de salida, los códigos de error, las respuestas
JSON, las herramientas, los ficheros y las exportaciones se registran en un fichero. Una
prueba lo compara con el código, y dice qué cambió y qué salto de versión necesita. Las
pruebas leen además ficheros de cada versión anterior a `1.0`.

## Consecuencias { #consequences }

- No se puede cambiar el contrato sin que se vea en la revisión.
- La salida de texto no está en él. Un script tiene que usar `--json`, los códigos de
  salida y los códigos de error.
- Los ficheros de un formato más nuevo se rechazan y no se sobrescriben, así que una
  versión antigua no daña un almacén.
- `sharedgraph.yml` rechaza las claves que no conoce. Un almacén que usa una clave nueva
  necesita la versión nueva en todos los equipos que lo leen.

## Evidencia { #evidence }

-
  [`test/contract/contract.json`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/contract/contract.json),
  [`docs/compatibility.md`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/docs/compatibility.md),
  [`src/core/config.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/core/config.ts)
-
  [`contract.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/contract/contract.test.ts):
  "the public contract is the reviewed one"
-
  [`contract.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/contract/contract.test.ts):
  "a change says what changed and the version step it needs"
-
  [`migration.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/migration/migration.test.ts):
  "there are fixtures of every version before 1.0"
