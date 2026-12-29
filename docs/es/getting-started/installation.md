---
title: Instalación
description: Qué necesita Sharedgraph y cómo instalarlo, actualizarlo y quitarlo.
---

# Instalación { #installation }

## Requisitos { #requirements }

| Requisito | Para qué se usa |
| --- | --- |
| Node.js 24 o posterior | Ejecutar Sharedgraph |
| Git 2.38 o posterior | Leer el proyecto y guardar los grafos |
| Un motor: [graphify](https://pypi.org/project/graphifyy/) 0.9.134 o una versión 0.9 posterior, o codebase-memory-mcp 0.13.0 | Construir un grafo. Solo en los equipos que construyen |
| OpenSSH 8.3 o posterior | Solo para las [firmas](../guides/signatures.md) |

graphify es el motor por defecto. Consulta [Elegir un motor](../guides/choose-an-engine.md).
Sharedgraph busca el motor en `PATH`, o en la ruta absoluta que indiques en
[`config.yml`](../reference/configuration.md#config-yml).

## Instala el comando { #install-the-command }

```console
npm install --global sharedgraph@1.2.0
```

## Comprueba la instalación { #check-the-installation }

```console
sharedgraph doctor
```

En un proyecto que ya tiene almacén y grafo:

```text
ok    node: 24.14.0
ok    git: git version 2.52.0.windows.1
ok    home: ~/.sharedgraph is private to its user
ok    config: ~/.sharedgraph (1 store)
ok    engine: graphify 0.9.137
ok    agents: codex, cursor, gemini, copilot
ok    stats: counted only in ~/.sharedgraph/stats.json; stats: false in config.yml turns it off
ok    project: github.com/acme/app
ok    store: https://github.com/acme/graphs.git (3 graphs)
ok    graph: commit 728eb864a9
```

`warn` señala algo que falta pero no siempre hace falta, como graphify en un equipo que solo
descarga grafos. Un `fail` hace que el comando termine con 1.

## Conecta tu agente de programación { #connect-your-coding-agent }

`sharedgraph setup` instala Sharedgraph en los agentes que encuentra en este equipo: el plugin
y su skill `sharedgraph` en Claude Code, y el servidor MCP en Codex, Cursor, Gemini CLI y
GitHub Copilot CLI. Consulta [Agentes de programación](../guides/coding-agents.md).

## Actualiza { #update }

Ejecuta la orden de instalación con la versión nueva. Después, ejecuta de nuevo
`sharedgraph setup` si Node.js o Sharedgraph han cambiado de sitio, y actualiza el plugin desde
`/plugin` en Claude Code. Si vienes de 0.x, lee
[Actualizar desde 0.x](../guides/update-from-0x.md).

## Quítalo { #remove }

```console
sharedgraph uninstall
npm uninstall --global sharedgraph
```

`uninstall` retira lo que `setup` añadió. Los ajustes y las copias locales se quedan en
`~/.sharedgraph/`; borra esa carpeta para quitarlos. Sharedgraph no escribe nada dentro de tus
proyectos.

## Siguiente paso { #next-step }

Sigue el [inicio rápido](quick-start.md).
