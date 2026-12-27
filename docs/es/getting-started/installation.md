---
title: Instalación
description: Qué necesita Sharedgraph y cómo instalar la herramienta de línea de comandos y el plugin de Claude Code.
---

# Instalación { #installation }

## Requisitos { #requirements }

| Requisito | Para qué |
| --- | --- |
| Node.js 24 o posterior | Ejecutar Sharedgraph |
| Git | Leer el proyecto y guardar los grafos |
| graphify 0.9.134 o una versión 0.9 posterior | Construir un grafo. Solo en los equipos que construyen |

Sharedgraph busca graphify en `PATH` o en la ruta absoluta que definas en
[`config.yml`](../reference/configuration.md#files-on-each-computer).

## Instala el comando { #install-the-command }

```console
npm install --global sharedgraph@0.1.0
```

## Comprueba la instalación { #check-the-installation }

```console
sharedgraph doctor
```

En un proyecto que ya tiene almacén y grafo:

```text
ok    node: 24.14.0
ok    git: git version 2.52.0.windows.1
ok    config: ~/.sharedgraph (1 store)
ok    engine: graphify 0.9.134
ok    agents: claude-code
ok    project: github.com/acme/app
ok    store: https://github.com/acme/graphs.git (1 graph)
ok    graph: commit da755e16cd
```

`warn` señala algo que falta pero que no siempre hace falta, como graphify en un
equipo que solo descarga grafos. Un `fail` hace que el comando termine con 1.

## Dónde guarda sus ficheros { #where-it-keeps-its-files }

Sharedgraph guarda sus ficheros en `~/.sharedgraph/`. Define `SHAREDGRAPH_HOME`
para usar otro directorio. No escribe nada dentro de tus proyectos. Consulta
[Configuración](../reference/configuration.md).

## Siguiente paso { #next-step }

Sigue el [inicio rápido](quick-start.md).
