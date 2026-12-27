---
title: Resolución de problemas
description: Qué significan las situaciones y los mensajes de error habituales de Sharedgraph y qué hacer.
---

# Resolución de problemas { #troubleshooting }

Empieza con `sharedgraph doctor`.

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

## No aparece nada al empezar una sesión { #nothing-appears-when-a-session-starts }

Es la respuesta esperada cuando la carpeta no es un proyecto o aún no hay copia
local de su grafo. Compruébalo con `sharedgraph status`. Consulta
[Qué grafo se usa](which-graph-is-used.md).

## Acabas de crear un almacén y no se encuentra { #a-store-was-just-created-and-is-not-found }

La ausencia de un almacén se recuerda durante un día, y un acceso denegado, durante
una hora. Ejecuta `init` con la URL del almacén para olvidarlo enseguida:

```console
sharedgraph init https://github.com/acme/graphs.git
```

Un repositorio privado y uno que no existe se ven igual. Comprueba que Git puede
identificarse en él, o define el almacén de este propietario en
[`config.yml`](../reference/configuration.md#files-on-each-computer).

## `publish` rechaza la rama { #publish-refuses-the-branch }

```text
store.conflict: Not published: the graph is from experiment, and the store lists main.
hint: Build main and publish that, or use --force.
```

Construye la rama indicada y publícala, o usa `--force`.

## Se cambió el nombre de un repositorio { #a-repository-was-renamed }

Un grafo se publica con la dirección de su proyecto. Después de cambiar el nombre del repositorio,
y cuando el almacén lista la dirección nueva, `status` dice que el grafo del almacén es de la
antigua, y `pull` no lo usa:

```text
store: https://github.com/acme/graphs.git has a graph of the old address github.com/acme/app; build and publish it again
```

```text
graph.missing: The published graph belongs to the old address github.com/acme/app.
hint: Run sharedgraph build and sharedgraph publish.
```

Construye y publica de nuevo. `publish` sustituye el grafo antiguo y lo dice:

```text
warning: The graph in the store belonged to github.com/acme/app and was replaced.
Published app at 4c856a80e2
```

## `measure` no puede leer las preguntas { #measure-cannot-read-the-questions }

```text
config.invalid: Cannot read ~/code/app\nothing.yml.
hint: Check that the file exists and can be read.
```

## El fichero de configuración no es válido { #the-configuration-file-is-not-valid }

`status` falla con el motivo, y `doctor` lo indica una sola vez:

```text
config.invalid: ~/.sharedgraph\config.yml: engines.graphify: must be the absolute path of an executable
hint: Fix the file and run the command again.
```

## Una ruta es demasiado larga en Windows { #a-path-is-too-long-on-windows }

Un `SHAREDGRAPH_HOME` muy profundo puede superar el límite de las rutas. Entonces Git o
el motor fallan con esta indicación:

```text
hint: A path is too long. Set SHAREDGRAPH_HOME to a shorter folder.
```

Define `SHAREDGRAPH_HOME` con una carpeta corta.

## Falta graphify o no está admitido { #graphify-is-missing-or-not-supported }

Para construir hace falta graphify 0.9.134 o una versión 0.9 posterior.

```text
engine.unsupported: graphify 0.9.46 is not supported.
hint: Install a supported version of the engine.
```

Instala una admitida, o define la ruta absoluta de la correcta en `engines` dentro de
`config.yml`.

## `setup` avisa de un marketplace { #setup-reports-a-marketplace }

Claude Code ya tiene un marketplace de plugins llamado `sharedgraph` de otro origen.
`setup` lo dice:

```text
agent.failed: The plugin marketplace sharedgraph of Claude Code is ~/code/app, not hector-ae21/ai_sharedgraph.
hint: Remove it with claude plugin marketplace remove sharedgraph and run setup again.
```

Quítalo si no lo necesitas y vuelve a ejecutar `setup`:

```console
claude plugin marketplace remove sharedgraph
```

## No se encuentra un símbolo { #a-symbol-is-not-found }

```text
nothingHere: not in the graph (graph da755e16cd, 0 behind). Search the files for it instead.
```

El símbolo puede ser posterior al grafo, o el grafo puede no cubrir ese fichero.

## Las respuestas listan resultados `unresolved` { #answers-list-unresolved-hits }

Una llamada que puede o no ser a esa función se lista aparte en lugar de
descartarse. Compruébala en el fichero, o añade `@file` al nombre.

## Códigos de error { #error-codes }

Consulta la lista en [Códigos de salida](../reference/exit-codes.md#error-codes).
