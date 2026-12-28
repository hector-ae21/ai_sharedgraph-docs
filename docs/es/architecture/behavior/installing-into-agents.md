---
title: Instalación en los agentes
description: Cómo Sharedgraph 1.x añade una entrada a la configuración de un agente, guarda una copia y vuelve a quitar la entrada.
---

# Instalación en los agentes

Claude Code tiene un comando para instalar plugins, y `setup` lo usa. Los demás agentes
guardan sus servidores MCP en un fichero del usuario, y `setup` cambia ese fichero. La
[guía](../../guides/coding-agents.md) lista los ficheros.

<div class="site-diagram" role="region" aria-label="Diagrama UML de estados desplazable de una entrada" tabindex="0" markdown>

![Setup añade y actualiza su entrada y se detiene ante la de otro; uninstall quita solo la suya, y no una cambiada a mano](../../../assets/diagrams/agent-entry-lifecycle.svg){ width="527" height="397" }

</div>

[Abrir el código PlantUML](../../../assets/diagrams/sources/agent-entry-lifecycle.puml)

## Cambiar un fichero { #changing-a-file }

1. Leer el fichero y encontrar el lugar de la entrada. Un fichero que no se puede leer,
   o una entrada con el mismo nombre que no escribió `setup`, detiene el agente con
   `agent.failed`.
2. Calcular el texto nuevo. Solo se añade la entrada. Los comentarios, el orden y los
   espacios se conservan.
3. Anotar lo que se va a añadir.
4. Guardar una copia del fichero en la carpeta de Sharedgraph, que solo puede leer el
   usuario.
5. Escribir un fichero nuevo junto al viejo, con los mismos permisos, y renombrarlo.

La entrada tiene las rutas absolutas de Node.js y del comando. Así no depende de lo que
contenga `PATH` cuando se inicia el agente, y hay que escribirla otra vez
[cuando Node.js se mueve](../../guides/coding-agents.md#after-nodejs-moves).

## Quitarla { #taking-it-out }

`uninstall` trabaja con las anotaciones. Cuando no cambió nada más, el fichero queda
igual que antes, byte a byte. Los servidores que se añadieron después se conservan. Un
fichero o una carpeta que creó `setup` se elimina cuando no contiene nada más.

Una entrada que ya no es la que escribió `setup` es del usuario. Se queda, y el comando
nombra el fichero.

## Claude Code { #claude-code }

`setup` añade el marketplace del repositorio e instala el plugin con el comando
`claude`. Cuando un marketplace con el mismo nombre apunta a otro repositorio, se
detiene. Anota cuál de las dos partes añadió, y `uninstall` quita solo esas.

## Evidencia { #evidence }

-
  [`src/agents/mcp-config.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/agents/mcp-config.ts),
  [`src/agents/jsonc.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/agents/jsonc.ts),
  [`src/agents/toml.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/agents/toml.ts),
  [`src/agents/claude.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/agents/claude.ts)
-
  [`mcp-config.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/agents/mcp-config.test.ts):
  "setup adds one entry and uninstall gives back the same file"
-
  [`mcp-config.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/agents/mcp-config.test.ts):
  "a file and folder that setup made are removed"
-
  [`mcp-config.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/agents/mcp-config.test.ts):
  "other servers added later stay when ours is removed"
-
  [`mcp-config.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/agents/mcp-config.test.ts):
  "an entry changed by hand is left, and setup does not touch it"
-
  [`mcp-config.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/agents/mcp-config.test.ts):
  "what cannot be changed safely is left as it is"
-
  [`agents.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/agents.test.ts):
  "setup stops at a marketplace of another repository with the same name"
-
  [`agents.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/agents.test.ts):
  "uninstall removes only what setup installed"
