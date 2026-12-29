---
title: Agentes de programación
description: Instala Sharedgraph en Claude Code, Codex, Cursor, Gemini CLI y GitHub Copilot CLI, o añade el servidor MCP a mano.
---

# Agentes de programación { #coding-agents }

## Instálalo en los agentes de este equipo { #install-into-the-agents-of-this-computer }

Instala primero el [comando](../getting-started/installation.md) y no ejecutes `setup` con
`npx`: la entrada que escribe contiene las rutas absolutas de Node.js y de Sharedgraph.

1. Mira qué cambiaría.

    ```console
    sharedgraph setup --dry-run
    ```

    ```text
    claude: not found
    codex:
      Add the MCP server sharedgraph in ~/.codex/config.toml
    cursor:
      Add the MCP server sharedgraph in ~/.cursor/mcp.json
    gemini:
      Add the MCP server sharedgraph in ~/.gemini/settings.json
    copilot:
      Add the MCP server sharedgraph in ~/.copilot/mcp-config.json
    Dry run: nothing was changed.
    ```

2. Ejecuta `sharedgraph setup`, o elige agentes con `--agent`, que puede repetirse.
3. Reinicia el agente para que lea su configuración.

Sin `--agent`, `setup` instala en todos los agentes que encuentra: Claude Code por su comando
`claude`, los demás por su comando o su carpeta de configuración. Solo se cambia la
configuración de tu usuario, nunca la de un proyecto.

| Agente | `--agent` | Qué cambia `setup` |
| --- | --- | --- |
| Claude Code | `claude` | Instala el [plugin](claude-code.md) |
| [Codex](https://learn.chatgpt.com/docs/extend/mcp) | `codex` | `config.toml` en `CODEX_HOME` o `~/.codex` |
| [Cursor](https://cursor.com/docs/mcp) | `cursor` | `~/.cursor/mcp.json` |
| [Gemini CLI](https://github.com/google-gemini/gemini-cli/blob/main/docs/tools/mcp-server.md) | `gemini` | `.gemini/settings.json` en `GEMINI_CLI_HOME` o tu carpeta personal |
| [GitHub Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-mcp-servers) | `copilot` | `mcp-config.json` en `COPILOT_HOME` o `~/.copilot` |

GitHub Copilot en Visual Studio Code guarda sus servidores en otro sitio y no se configura.

## Qué se escribe y las copias de seguridad { #what-is-written-and-the-backups }

`setup` añade una entrada llamada `sharedgraph` y deja el resto del texto como está,
comentarios incluidos. En un fichero de Cursor tiene esta forma, con las rutas absolutas de tu
equipo:

```json
{
  "mcpServers": {
    "sharedgraph": {
      "type": "stdio",
      "command": "/usr/local/bin/node",
      "args": [
        "/usr/local/lib/node_modules/sharedgraph/bin/sharedgraph.js",
        "mcp"
      ]
    }
  }
}
```

Antes de cambiar un fichero que ya existe, guarda una copia en `backups`, dentro de la carpeta
de Sharedgraph. Esa copia contiene todo lo que tenía el fichero, claves incluidas. Un fichero
que no se puede leer, o que ya tiene otro servidor con ese nombre, no se cambia.

A un agente que no pasa tu entorno a sus servidores hay que añadirle a mano
`SHAREDGRAPH_HOME` en la entrada cuando la uses.

## Cuando Node.js cambia de sitio { #after-nodejs-moves }

Ejecuta `sharedgraph setup` de nuevo después de mover o reinstalar Node.js o Sharedgraph.
Actualiza las entradas que añadió.

## Quítalo { #remove-it }

```console
sharedgraph uninstall --dry-run
```

`uninstall` retira lo que `setup` añadió. Deja una entrada que se haya cambiado después, y lo
dice:

```text
codex: Left the MCP server sharedgraph in ~/.codex/config.toml: it was changed after setup. Remove it by hand.
cursor: Remove the MCP server sharedgraph from ~/.cursor/mcp.json
gemini: Remove the MCP server sharedgraph from ~/.gemini/settings.json
copilot: Remove the MCP server sharedgraph from ~/.copilot/mcp-config.json
Settings and local copies stay in ~/.sharedgraph; delete it to remove them.
```

## El servidor MCP { #the-mcp-server }

`sharedgraph mcp` habla el [Model Context Protocol](https://modelcontextprotocol.io) por la
entrada y la salida estándar, en la revisión 2026-07-28 y en las revisiones 2025-06-18 y
2025-11-25. Puedes añadirlo a mano a cualquier cliente que arranque servidores así: el comando
es `sharedgraph` y el argumento `mcp`. Sus herramientas están en
[Herramientas MCP](../reference/mcp-tools.md),
con su entrada en el [registro MCP](../reference/mcp-tools.md#mcp-registry) y cómo
[ejecutarlo desde la imagen](../reference/mcp-tools.md#run-the-server-from-the-image).
