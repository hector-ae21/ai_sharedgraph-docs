---
title: "ADR-014: Cambiar los ficheros de los agentes de forma que se pueda deshacer"
description: Setup añade una entrada como texto, la anota y quita solo lo que añadió.
---

# ADR-014: Cambiar los ficheros de los agentes de forma que se pueda deshacer

| Atributo | Valor |
| --- | --- |
| Estado | En vigor en `1.3.0` |
| Primera versión que lo muestra | `0.4.0`, publicada el 2026-12-28 ([changelog](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/CHANGELOG.md)) |

## Contexto { #context }

La configuración de un agente es del usuario. Puede tener comentarios, un orden y otros
servidores, y una herramienta que la lea y la vuelva a escribir perdería parte de eso.

## Decisión { #decision }

`setup` cambia el texto del fichero solo donde va la entrada, anota lo que añadió y
guarda una copia del fichero. `uninstall` quita ese texto, y deja una entrada que ya no
es la misma.

## Consecuencias { #consequences }

- Tras `uninstall`, un fichero que nadie más cambió es igual que antes.
- Un fichero con una forma que no se puede cambiar de manera segura se rechaza, y el
  usuario lo edita a mano.
- La entrada tiene rutas absolutas, así que deja de funcionar cuando Node.js se mueve a
  otra carpeta.
- Las copias contienen lo que contuvieran los ficheros, también tokens. Están en la
  carpeta privada de Sharedgraph, y `uninstall` no las elimina.

## Evidencia { #evidence }

-
  [`src/agents/mcp-config.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/agents/mcp-config.ts),
  [`src/agents/jsonc.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/agents/jsonc.ts),
  [`src/agents/toml.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/agents/toml.ts)
-
  [`mcp-config.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/agents/mcp-config.test.ts):
  "setup adds one entry and uninstall gives back the same file"
-
  [`mcp-config.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/agents/mcp-config.test.ts):
  "an entry changed by hand is left, and setup does not touch it"
-
  [`mcp-config.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/agents/mcp-config.test.ts):
  "what cannot be changed safely is left as it is"
