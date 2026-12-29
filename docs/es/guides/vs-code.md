---
title: Visual Studio Code
description: Mira en Visual Studio Code quién llama a una función y a qué afecta un cambio, con el grafo de tu repositorio.
---

# Visual Studio Code { #visual-studio-code }

La extensión [`sharedgraph-vscode`](https://github.com/hector-ae21/sharedgraph-vscode) muestra quién
llama a una función y a qué afecta un cambio sin salir del editor. Ejecuta el comando
`sharedgraph` de tu equipo.

## Requisitos { #requirements }

- VS Code 1.105 o posterior.
- `sharedgraph` 1.0.0 o posterior, con lo que necesita. Consulta
  [Instalación](../getting-started/installation.md).
- Un repositorio con un grafo, publicado en su almacén o construido con `sharedgraph build`.
  `sharedgraph status` en el repositorio dice cuál tiene.

## Instálala { #install-it }

Descarga el fichero `.vsix` de las
[releases de la extensión](https://github.com/hector-ae21/sharedgraph-vscode/releases). Después
ejecuta `Extensions: Install from VSIX...` en la paleta de comandos, o este comando con el nombre
del fichero que hayas descargado:

```console
code --install-extension sharedgraph-vscode-0.1.0.vsix
```

## Comandos { #commands }

Pon el cursor en un símbolo y usa el menú contextual del editor o la paleta de comandos.

| Comando | Qué muestra |
| --- | --- |
| Sharedgraph: Who Calls This | Los lugares que llaman a la función |
| Sharedgraph: What This Calls | Las funciones a las que llama |
| Sharedgraph: Impact of Changing This | Quién la llama, por distancia, con los de los tests marcados |
| Sharedgraph: Show Graph State | El detalle del elemento de la barra de estado |
| Sharedgraph: Refresh Graph State | Vuelve a leer el estado |

Los resultados aparecen en la vista **Sharedgraph** del panel, agrupados por fichero. La barra de
estado dice si el grafo está al día, atrasado, si falta o si no se ha encontrado el comando.

## Ajustes { #settings }

| Ajuste | Por defecto | Significado |
| --- | --- | --- |
| `sharedgraph.path` | vacío | Ruta absoluta del comando. Vacío lo busca en `PATH`. Un espacio de trabajo no puede fijarlo |
| `sharedgraph.deep` | `false` | Sigue las llamadas más allá de un paso en Who Calls This y What This Calls |

## Límites y privacidad { #limits-and-privacy }

Una lista muestra como máximo 200 resultados y dice cuántos quedaron fuera. La extensión está
desactivada en espacios de trabajo no confiables y virtuales. No tiene telemetría y no envía nada
por la red por sí misma: ejecuta comandos de `sharedgraph` de solo lectura, que pueden contactar
con el almacén Git de tu proyecto.
