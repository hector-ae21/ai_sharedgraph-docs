---
title: Herramientas MCP
description: Las herramientas del servidor MCP de Sharedgraph, sus argumentos y sus respuestas.
---

# Herramientas MCP { #mcp-tools }

`sharedgraph mcp` ofrece cinco herramientas por la entrada y la salida estándar. `setup` lo añade
a [Codex, Cursor, Gemini CLI y GitHub Copilot CLI](../guides/coding-agents.md). Responde a la
revisión 2026-07-28 del Model Context Protocol y a las revisiones 2025-06-18 y 2025-11-25.

## Registro MCP { #mcp-registry }

El servidor figura en el registro MCP como `io.github.hector-ae21/sharedgraph`, desde la 1.3.0.
La entrada arranca el paquete de npm con el argumento `mcp`, por la entrada y la salida
estándar, así que necesita Node.js 24 o posterior y Git 2.38 o posterior.

## Ejecuta el servidor desde la imagen { #run-the-server-from-the-image }

Para un cliente MCP, el comando es `docker run -i --rm`, con los volúmenes de la
[imagen de contenedor](../getting-started/installation.md), y el argumento `mcp`. Escribe la
ruta absoluta de tu proyecto:

```json
{
  "mcpServers": {
    "sharedgraph": {
      "command": "docker",
      "args": [
        "run", "-i", "--rm",
        "-v", "/home/ada/app:/work:ro",
        "-v", "sharedgraph:/home/node/.sharedgraph",
        "ghcr.io/hector-ae21/sharedgraph:1.3.0",
        "mcp"
      ]
    }
  }
}
```

El proyecto se monta en `/work`, donde arranca el servidor. Un cliente que da sus carpetas como
raíces da rutas de tu equipo, que no existen en el contenedor: en ese caso la llamada tiene que
pasar `cwd` con `/work`.

## Herramientas { #tools }

| Herramienta | Responde | Obligatorios | Opcionales |
| --- | --- | --- | --- |
| `callers` | Quién llama a una función, o construye un tipo | `name` | `deep`, `tests`, `limit`, `within`, `cwd` |
| `calls` | A qué llama una función | `name` | `deep`, `tests`, `limit`, `within`, `cwd` |
| `path` | La cadena de llamadas más corta de una función a otra | `from`, `to` | `within`, `cwd` |
| `impact` | A quién afecta cambiar una función o un tipo | `name` | `group`, `depth`, `limit`, `within`, `cwd` |
| `status` | Qué grafo tiene el proyecto y cuánto lleva de retraso | | `cwd` |

## Argumentos { #arguments }

| Argumento | Tipo | Significado |
| --- | --- | --- |
| `name` | texto | `name`, `name@part/of/path`, `Class::method` o `new Class` |
| `from`, `to` | texto | Función de partida y de llegada |
| `deep` | booleano | Sigue las llamadas más allá de un paso |
| `tests` | booleano | Cuenta también las llamadas en los tests |
| `limit` | entero, de 1 a 200 | Máximo de resultados (por defecto: 30) |
| `depth` | entero, de 1 a 20 | Paso más lejano que se sigue (por defecto: 5) |
| `group` | texto | Grupo del almacén cuyos demás proyectos también se leen |
| `within` | texto | Sigue solo llamadas desde o hacia funciones de esta carpeta del proyecto |
| `cwd` | texto | Ruta absoluta de la carpeta del proyecto |

Los argumentos de texto tienen de 1 a 1000 caracteres. Un argumento desconocido se rechaza.

## Respuestas { #answers }

Las herramientas responden con el mismo texto que los [comandos](commands.md), cortado en 40 000
caracteres. Una llamada a `callers` con `deep` en el proyecto de ejemplo:

```json
{
  "content": [
    {
      "type": "text",
      "text": "callers of parseConfig (graph d52eb9b774, 0 behind)\nloadConfig src/config.js:6\n2 startServer src/server.js:4 via loadConfig\n3 main src/app.js:4 via startServer\n= 3 results, tests left out"
    }
  ],
  "isError": false
}
```

Un fallo es una respuesta con `isError`, con el código y la indicación del comando.

Todas las herramientas están marcadas como de solo lectura: no cambian nada en un proyecto ni en
un almacén. Como los comandos, pueden descargar un grafo a la carpeta de Sharedgraph, con la misma
[política de firmas](../guides/signatures.md). El proyecto es la carpeta de `cwd`; si no, la raíz
que da el cliente; si no, la carpeta en la que arrancó el servidor. Cuando varias raíces son
proyectos, pasa `cwd`.
