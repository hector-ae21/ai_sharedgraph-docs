---
title: Compatibilidad
description: Las versiones admitidas y lo que conserva una versión 1.x de Sharedgraph.
---

# Compatibilidad { #compatibility }

Sharedgraph sigue el [versionado semántico](https://semver.org/spec/v2.0.0.html). Si vienes de una
versión anterior, consulta [Actualizar desde 0.x](../guides/update-from-0x.md).

## Versiones admitidas { #supported-versions }

| Programa | Versiones |
| --- | --- |
| Node.js, para el paquete de npm | 24 y posteriores. Los tests se ejecutan con 24 y 26 en Linux y Windows, y con 24 en macOS |
| Git | 2.38 y posteriores. Los tests se ejecutan con 2.38.0 en Linux y con el Git actual de los ejecutores de CI |
| OpenSSH, solo para las firmas | 8.3 y posteriores |
| graphify | 0.9.134 y 0.9.x posteriores |
| codebase-memory-mcp | 0.13.0, probado solo en Linux x86_64 |

Desde la 1.3.0 hay además ejecutables para Linux, macOS y Windows en x64 y arm64, y una imagen de
contenedor para `linux/amd64` y `linux/arm64`. Ambos traen su propio Node.js. Los ejecutables de
Linux necesitan glibc; consulta [Ejecutables de Linux](../getting-started/installation.md#linux-executables).

Dejar de admitir una versión de esta lista necesita una versión mayor. Una versión menor puede
añadir alguna.

## Qué es estable en 1.x { #what-is-stable-in-1x }

| Parte | Qué se conserva |
| --- | --- |
| Línea de comandos | Nombres de los comandos, opciones y sus alias, argumentos posicionales, los valores de las opciones de conjunto cerrado y los valores por defecto de `--limit`, `--depth` y `--max`. `-C`, `--json`, `--help`, `-h` y `--version` |
| Códigos de salida | `0` hecho, `1` ha fallado, `2` uso incorrecto, `3` el grafo está desactualizado o falta |
| Códigos de error | Los de los fallos, como `graph.missing`, los de `verify` y `unexpected` |
| Respuestas `--json` | Claves, tipos y unidades. Los tamaños van en bytes y las fechas en ISO 8601; `ms`, `Usd` y `Days` en el nombre de una clave indican su unidad |
| MCP | Nombres de las herramientas, sus argumentos y anotaciones, y las revisiones del protocolo que se responden |
| Ficheros | `sharedgraph.yml`, `config.yml`, `meta.json`, `graph.json.gz`, el `build.json` de una medición, los nombres de los ficheros de un grafo, las ramas de un almacén que contienen grafos, los nombres de sus carpetas y los esquemas JSON |
| Biblioteca | Los nombres y tipos que da `import ... from 'sharedgraph'` |
| Entorno | `SHAREDGRAPH_HOME`, `SHAREDGRAPH_SIGNING_KEY` y, en una tarea programada, `SHAREDGRAPH_READ_TOKEN`, `SHAREDGRAPH_STORE_TOKEN` y `SHAREDGRAPH_SIGNING_KEY` |
| Agentes | El comando `hook session-start` y la entrada del servidor MCP que escribe `setup` |

Una versión **mayor** puede quitar o renombrar cualquiera de ellos, cambiar el tipo o el
significado de un valor, o pedir algo nuevo a una línea de comandos o a un fichero. Una versión
**menor** puede añadir comandos, opciones, claves, herramientas y códigos de error, y aceptar
valores nuevos: lee las respuestas `--json` de forma que una clave nueva no moleste, y trata como
fallo un código de error que no conozcas. Una versión de **parche** no cambia nada de esto.

## Qué no es estable { #what-is-not-stable }

- **La salida de texto**: las líneas que imprime un comando sin `--json`, los textos de ayuda, los
  mensajes, indicaciones y avisos, lo que `hook session-start` dice a un agente y el texto de las
  respuestas MCP. Los scripts deben usar `--json`, los códigos de salida y los de error.
- **La página que escribe `site`**: su aspecto, sus ficheros salvo `index.html` y el formato de sus
  datos.
- **El contenido propio de cada motor**: las propiedades de nodos y aristas distintas de las del
  [formato del grafo](graph-format.md), qué símbolos y relaciones encuentra un motor y el
  contenido de `report.md`.
- **La carpeta de Sharedgraph**, salvo `config.yml`. La versión siguiente lee lo que dejó la
  anterior.
- **Los módulos del paquete** distintos de la entrada principal, y la disposición del código.

## Versiones de formato { #format-versions }

`sharedgraph.yml` y `config.yml` tienen `version: 1`, y `meta.json` tiene `formatVersion: 1`. Esos
números solo cambian en una versión mayor. Una versión menor puede añadir una clave opcional.
`sharedgraph.yml` y `config.yml` rechazan las claves que no conocen, así que un fichero que use una
clave nueva necesita esa versión menor en todos los equipos que lo lean; el registro de cambios lo
dice cuando ocurre. Toda versión 1.x lee lo que escribieron la 0.1.0 y posteriores.

Las claves `layout`, `owner`, `branches` y `maxBranches` de `sharedgraph.yml` son nuevas en la
1.1.0. La 1.0.x rechaza un fichero que las tenga, así que actualiza todos los equipos antes de
[pasar un almacén](../guides/move-to-one-branch.md) o de usar uno creado con la 1.1.0.
