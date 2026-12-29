---
title: Comandos
description: Todos los comandos de Sharedgraph, sus opciones, salida y códigos de salida, y la skill.
---

# Comandos { #commands }

Todos los comandos admiten `--json`, `--help` y `-C <folder>`, que los ejecuta como si
empezaran en esa carpeta. Los que cambian algo admiten `--dry-run`.
`sharedgraph --version` imprime la versión.

| Comando | Qué hace |
| --- | --- |
| [`sharedgraph setup`](#sharedgraph-setup) | Instala Sharedgraph en los [agentes de programación](../guides/coding-agents.md) de este equipo: el plugin en Claude Code y el servidor MCP en los demás. |
| [`sharedgraph uninstall`](#sharedgraph-uninstall) | Quita de los agentes de este equipo lo que añadió `setup`. |
| [`sharedgraph init`](#sharedgraph-init) | Crea un [almacén](../guides/store-repository.md) en un repositorio vacío, o empieza a usar uno. |
| [`sharedgraph add`](#sharedgraph-add) | Añade un proyecto a la lista de su almacén. |
| [`sharedgraph remove`](#sharedgraph-remove) | Saca un proyecto de su almacén y [borra su grafo](../guides/remove-a-project.md). |
| [`sharedgraph migrate`](#sharedgraph-migrate) | [Pasa un almacén](../guides/move-to-one-branch.md) a una sola rama. |
| [`sharedgraph group list`](#sharedgraph-group-list) | Lista los [grupos](../guides/groups-and-impact.md) de un almacén. |
| [`sharedgraph group add`](#sharedgraph-group-add) | Pone proyectos en un grupo, que se crea si es nuevo. |
| [`sharedgraph group remove`](#sharedgraph-group-remove) | Saca proyectos de un grupo, o borra el grupo si no se nombra ninguno. |
| [`sharedgraph build`](#sharedgraph-build) | Construye en este equipo el grafo del commit actual. |
| [`sharedgraph publish`](#sharedgraph-publish) | Publica en el almacén el grafo construido en este equipo. |
| [`sharedgraph sync`](#sharedgraph-sync) | Publica el grafo de cada proyecto listado cuya rama se ha movido. |
| [`sharedgraph pull`](#sharedgraph-pull) | Descarga el grafo publicado de un proyecto, o de todos los que hay bajo una carpeta. |
| [`sharedgraph status`](#sharedgraph-status) | Dice [qué grafo](../guides/which-graph-is-used.md) tiene este proyecto y lo antiguo que es. |
| [`sharedgraph verify`](#sharedgraph-verify) | Comprueba el grafo publicado de un proyecto, o todos los de su almacén. |
| [`sharedgraph doctor`](#sharedgraph-doctor) | Comprueba lo que Sharedgraph necesita en este equipo y para este proyecto. |
| [`sharedgraph site`](#sharedgraph-site) | Escribe una [página web estática](../guides/static-site.md) de un almacén y sus grafos. |
| [`sharedgraph mcp`](#sharedgraph-mcp) | Sirve las consultas a los agentes como [servidor MCP](mcp-tools.md) por la entrada y la salida estándar. |
| [`sharedgraph callers`](#sharedgraph-callers) | Lista quién llama a una función, o construye un tipo. |
| [`sharedgraph calls`](#sharedgraph-calls) | Lista a qué llama una función. |
| [`sharedgraph path`](#sharedgraph-path) | Muestra la cadena de llamadas más corta de una función a otra. |
| [`sharedgraph impact`](#sharedgraph-impact) | Muestra a quién afecta cambiar una función o un tipo. |
| [`sharedgraph stats`](#sharedgraph-stats) | Muestra las [preguntas hechas](configuration.md#local-counts) en este equipo. |
| [`sharedgraph measure`](#sharedgraph-measure) | Hace a Claude Code las mismas preguntas con y sin el grafo y compara. |
| [`sharedgraph hook session-start`](#sharedgraph-hook-session-start) | Imprime lo que se le dice a un agente al empezar una sesión. |

## Fallos {#failures}

Un fallo imprime su código y qué hacer en la salida de error. Con `--json` se escribe también en
la salida estándar:

```json
{ "error": { "code": "graph.missing", "message": "...", "hint": "..." } }
```

Los códigos están en [Códigos de salida](exit-codes.md). Los comandos, opciones, códigos de
salida y de error y las respuestas `--json` son
[estables dentro de una versión mayor](compatibility.md); la salida de texto, no.

## Nombres en las consultas {#names-in-queries}

`<name[@file]>` es el nombre de una función, seguido opcionalmente de `@` y parte de la ruta
del fichero que la define. El nombre puede ser `Class::method` o `new Class`.

Una consulta une las llamadas del grafo con una búsqueda de texto en el proyecto. Tiene una línea
por resultado, con el número de pasos delante cuando es más de uno. Una llamada que no se puede
asignar se lista como `unresolved:`, consulta
[Llamadas sobre valores](../guides/which-graph-is-used.md#calls-on-values). Una consulta en un
equipo sin copia del grafo lo descarga primero. Un símbolo que no está en el grafo, o dos
funciones sin cadena de llamadas, se dicen en una línea:

```text
no call path from parseConfig to main (graph d52eb9b774, 0 behind). Search the files instead.
```

## La skill {#the-skill}

El plugin de Claude Code da al agente una skill, `sharedgraph`. El agente la usa para saber
quién llama a una función, a qué llama, cómo llega una función a otra o a quién afecta un cambio,
antes de leer muchos ficheros. Ejecuta los comandos de consulta, y `sync` y `verify` cuando se
lo pides. No escribe nada en tu proyecto. Consulta
[Claude Code](../guides/claude-code.md#the-skill).

## Todos los comandos {#every-command}

### `sharedgraph setup` {#sharedgraph-setup}

Instala Sharedgraph en los [agentes de programación](../guides/coding-agents.md) de este equipo: el plugin en Claude Code y el servidor MCP en los demás.

```text
sharedgraph setup [--agent <name>]... [--dry-run]
```

| Opción | Efecto |
| --- | --- |
| `--agent <name>` | Agentes `claude`, `codex`, `cursor`, `gemini` o `copilot` (por defecto: los que encuentre) |
| `--dry-run` | Muestra qué se instalaría y no cambia nada |

Ejemplo:

```console
sharedgraph setup --agent claude --dry-run
```

```text
claude:
  Add the plugin marketplace hector-ae21/ai_sharedgraph
  Install the plugin sharedgraph@sharedgraph
Dry run: nothing was changed.
```

Códigos de salida: `0` hecho, `1` un agente ha fallado, `2` uso incorrecto.

### `sharedgraph uninstall` {#sharedgraph-uninstall}

Quita de los agentes de este equipo lo que añadió `setup`.

```text
sharedgraph uninstall [--dry-run]
```

| Opción | Efecto |
| --- | --- |
| `--dry-run` | Muestra qué se quitaría y no cambia nada |

Ejemplo:

```console
sharedgraph uninstall --dry-run
```

```text
codex: Remove the MCP server sharedgraph from ~/.codex/config.toml
Settings and local copies stay in ~/.sharedgraph; delete it to remove them.
Dry run: nothing was changed.
```

Códigos de salida: `0` hecho, `1` un agente ha fallado, `2` uso incorrecto.

### `sharedgraph init` {#sharedgraph-init}

Crea un [almacén](../guides/store-repository.md) en un repositorio vacío, o empieza a usar uno.

```text
sharedgraph init <store-url> [--ci <platform>] [--dry-run]
```

| Opción | Efecto |
| --- | --- |
| `--ci <platform>` | Escribe además una tarea programada de `sync`: `github`, `gitlab` o `gitea` |
| `--dry-run` | Comprueba el repositorio y no cambia nada |

Ejemplo:

```console
sharedgraph init git@github.com:acme/graphs.git
```

```text
Created the store in https://github.com/acme/graphs.git
Using it for the projects of github.com/acme
```

Códigos de salida: `0` hecho, `1` ha fallado, `2` uso incorrecto.

### `sharedgraph add` {#sharedgraph-add}

Añade un proyecto a la lista de su almacén.

```text
sharedgraph add <repo-url> [--branch <name>] [--branches <name>]... [--model <policy>] [--exclude <pattern>]... [--dry-run]
```

| Opción | Efecto |
| --- | --- |
| `--branch <name>` | Rama cuyo grafo guarda el almacén (por defecto: la del remoto) |
| `--branches <name>` | Otras ramas que guardar: `protected`, o nombres y patrones; puede repetirse |
| `--model <policy>` | Qué modelo puede leer los ficheros: `none`, `local`, `gemini` o `claude` |
| `--exclude <pattern>` | Ficheros que se dejan fuera del grafo; puede repetirse |
| `--dry-run` | Muestra qué se añadiría y no cambia nada |

Ejemplo:

```console
sharedgraph add https://github.com/acme/app.git --branch main
```

```text
Added app (branch main) in https://github.com/acme/graphs.git
```

Códigos de salida: `0` hecho, `1` ha fallado, `2` uso incorrecto.

### `sharedgraph remove` {#sharedgraph-remove}

Saca un proyecto de su almacén y [borra su grafo](../guides/remove-a-project.md).

```text
sharedgraph remove <project> [--branch <name>] [--keep-graph] [--dry-run]
```

| Opción | Efecto |
| --- | --- |
| `--branch <name>` | Borra solo el grafo de esta rama y deja el proyecto en la lista |
| `--keep-graph` | Deja el grafo publicado en el almacén |
| `--dry-run` | Muestra qué se quitaría y no cambia nada |

Ejemplo:

```console
sharedgraph remove shop --dry-run
```

```text
Would remove shop from the list
Would delete the graph of shop (main)
```

Códigos de salida: `0` hecho, `1` ha fallado, `2` uso incorrecto.

### `sharedgraph migrate` {#sharedgraph-migrate}

Pasa un almacén a una sola rama con una carpeta por grafo. Consulta [Pasar un almacén a una sola rama](../guides/move-to-one-branch.md).

```text
sharedgraph migrate [<store-url>] [--branches protected] [--keep-branches] [--dry-run]
```

| Opción | Efecto |
| --- | --- |
| `--branches protected` | Guarda además un grafo de cada rama protegida |
| `--keep-branches` | No borra las ramas `graph/<project>` |
| `--dry-run` | Muestra qué cambiaría y no cambia nada |

Códigos de salida: `0` hecho, `1` ha fallado, `2` uso incorrecto.

### `sharedgraph group list` {#sharedgraph-group-list}

Lista los [grupos](../guides/groups-and-impact.md) de un almacén.

```text
sharedgraph group list
```

Ejemplo:

```console
sharedgraph group list
```

```text
web: core, shop
```

Códigos de salida: `0` hecho, `1` ha fallado, `2` uso incorrecto.

### `sharedgraph group add` {#sharedgraph-group-add}

Pone proyectos en un grupo, que se crea si es nuevo.

```text
sharedgraph group add <group> <project>... [--dry-run]
```

| Opción | Efecto |
| --- | --- |
| `--dry-run` | Muestra qué cambiaría y no cambia nada |

Ejemplo:

```console
sharedgraph group add web core shop
```

```text
Added core, shop to the group web
```

Códigos de salida: `0` hecho, `1` ha fallado, `2` uso incorrecto.

### `sharedgraph group remove` {#sharedgraph-group-remove}

Saca proyectos de un grupo, o borra el grupo si no se nombra ninguno.

```text
sharedgraph group remove <group> [<project>...] [--dry-run]
```

| Opción | Efecto |
| --- | --- |
| `--dry-run` | Muestra qué cambiaría y no cambia nada |

Ejemplo:

```console
sharedgraph group remove web shop --dry-run
```

```text
Would remove shop from the group web
```

Códigos de salida: `0` hecho, `1` ha fallado, `2` uso incorrecto.

### `sharedgraph build` {#sharedgraph-build}

Construye en este equipo el grafo del commit actual.

```text
sharedgraph build [path] [--yes] [--dry-run]
```

| Opción | Efecto |
| --- | --- |
| `--yes` | Acepta enviar ficheros a un modelo sin preguntar |
| `--dry-run` | Muestra qué se construiría y no construye nada |

Ejemplo:

```console
sharedgraph build
```

```text
Built the graph of 728eb864a9: 10 nodes, 17 edges
```

Códigos de salida: `0` hecho, `1` ha fallado, `2` uso incorrecto.

### `sharedgraph publish` {#sharedgraph-publish}

Publica en el almacén el grafo construido en este equipo. Admite un grafo de la rama listada, salvo con `--force`. Un grafo igual o más nuevo se queda.

```text
sharedgraph publish [path] [--force] [--dry-run]
```

| Opción | Efecto |
| --- | --- |
| `--force` | Publica sobre un grafo más nuevo o desde otra rama |
| `--dry-run` | Muestra qué se publicaría y no cambia nada |

Ejemplo:

```console
sharedgraph publish
```

```text
Published app at 728eb864a9
```

Códigos de salida: `0` hecho, `1` ha fallado, `2` uso incorrecto, `3` aquí no se ha construido ningún grafo.

### `sharedgraph sync` {#sharedgraph-sync}

Publica el grafo de cada proyecto listado cuya rama se ha movido. Consulta [Mantener los grafos al día](../guides/keep-graphs-up-to-date.md). `sync <url>` equivale a `--store <url>`, y `--only` se sigue aceptando en lugar de `--project`.

```text
sharedgraph sync [--store <url>] [--project <name>]... [--full] [--keep-removed] [--max <n>] [--yes] [--dry-run]
```

| Opción | Efecto |
| --- | --- |
| `--store <url>` | Almacén en el que publicar, en lugar del del proyecto |
| `--project <name>` | Mira solo este proyecto del almacén; puede repetirse |
| `--full` | Publica también los proyectos cuya rama no se ha movido |
| `--keep-removed` | Conserva los grafos de ramas que no existen o no están elegidas |
| `--max <n>` | Máximo de proyectos construidos a la vez (por defecto: 2) |
| `--yes` | Acepta enviar ficheros al modelo que nombra un proyecto |
| `--dry-run` | Muestra qué se publicaría y no construye nada |

Ejemplo:

```console
sharedgraph sync
```

```text
published app d52eb9b774
current core 5caa9d3f3a
current shop 80e1229e01
3 projects: 1 published, 2 up to date, 0 failed
```

Una rama que no sea la listada y no tenga nada que analizar aparece como `empty`, que no es un fallo.

Códigos de salida: `0` hecho, `1` ha fallado un proyecto o el comando, `2` uso incorrecto.

### `sharedgraph pull` {#sharedgraph-pull}

Descarga el grafo publicado de un proyecto, o de todos los que hay bajo una carpeta.

```text
sharedgraph pull [path | --under <folder>] [--branch <name>] [--dry-run]
```

| Opción | Efecto |
| --- | --- |
| `--branch <name>` | Descarga solo el grafo de esta rama, en un almacén con carpetas |
| `--under <folder>` | Descarga para cada proyecto Git bajo esta carpeta |
| `--dry-run` | Muestra qué se descargaría y no cambia nada |

Ejemplo:

```console
sharedgraph pull
```

```text
Fetched the graph of 728eb864a9
```

Códigos de salida: `0` hecho, `1` ha fallado, `2` uso incorrecto, `3` no hay ningún grafo publicado.

### `sharedgraph status` {#sharedgraph-status}

Dice [qué grafo](../guides/which-graph-is-used.md) tiene este proyecto y lo antiguo que es.

```text
sharedgraph status
```

Ejemplo:

```console
sharedgraph status
```

```text
project: github.com/acme/app at d52eb9b774
graph: 728eb864a9 (1 commit behind), built 2026-12-28T09:08:08.520Z
engine: graphify 0.9.137, model none
size: 10 nodes, 17 edges
built here
store: https://github.com/acme/graphs.git has 728eb864a9
```

Códigos de salida: `0` el grafo está al día, `1` ha fallado, `2` uso incorrecto, `3` el grafo está desactualizado o falta.

### `sharedgraph verify` {#sharedgraph-verify}

Comprueba el grafo publicado de un proyecto, o todos los de su almacén. Consulta [Firmas](../guides/signatures.md#verify-a-store).

```text
sharedgraph verify [path | --all]
```

| Opción | Efecto |
| --- | --- |
| `--all` | Comprueba todos los grafos del almacén |

Ejemplo:

```console
sharedgraph verify --all
```

```text
ok app d52eb9b774
ok core 5caa9d3f3a
ok shop 80e1229e01
3 graphs: 0 with problems
```

Códigos de salida: `0` sin problemas, `1` algún grafo tiene problemas o el comando ha fallado, `2` uso incorrecto, `3` el proyecto no tiene grafo publicado.

### `sharedgraph doctor` {#sharedgraph-doctor}

Comprueba lo que Sharedgraph necesita en este equipo y para este proyecto. Consulta [la salida completa](../getting-started/installation.md#check-the-installation).

```text
sharedgraph doctor
```

Ejemplo:

```console
sharedgraph doctor
```

```text
ok    node: 24.14.0
ok    git: git version 2.52.0.windows.1
warn  agents: no coding agent was found
```

Códigos de salida: `0` no falla ninguna comprobación, `1` falla alguna, `2` uso incorrecto.

### `sharedgraph site` {#sharedgraph-site}

Escribe una [página web estática](../guides/static-site.md) de un almacén y sus grafos.

```text
sharedgraph site [--out <folder>] [--project <name>]... [--store <url>] [--dry-run]
```

| Opción | Efecto |
| --- | --- |
| `--out <folder>` | Carpeta que se escribe (por defecto: `sharedgraph-site`, fuera de árboles de trabajo de Git) |
| `--project <name>` | Incluye solo este proyecto del almacén; puede repetirse |
| `--store <url>` | Almacén que se lee, en lugar del del proyecto |
| `--dry-run` | Muestra qué contendría la página y no escribe nada |

Ejemplo:

```console
sharedgraph site --out ~/graphs-page
```

```text
published app d52eb9b774: 12 nodes, 18 edges
published core 5caa9d3f3a: 8 nodes, 6 edges
published shop 80e1229e01: 12 nodes, 11 edges
3 projects: 3 published, 0 without a graph, 0 unreadable
Wrote ~/graphs-page
Open ~/graphs-page/index.html in a browser
```

Códigos de salida: `0` hecho, `1` no se puede leer un grafo o el comando ha fallado, `2` uso incorrecto.

### `sharedgraph mcp` {#sharedgraph-mcp}

Sirve las consultas a los agentes como [servidor MCP](mcp-tools.md) por la entrada y la salida estándar. Su salida es el protocolo, así que `--json` no cambia nada.

```text
sharedgraph mcp
```

Códigos de salida: `0` cuando el cliente cierra la entrada, `2` uso incorrecto.

### `sharedgraph callers` {#sharedgraph-callers}

Lista quién llama a una función, o construye un tipo. Consulta [los nombres en las consultas](#names-in-queries).

```text
sharedgraph callers <name[@file]> [--deep] [--tests] [--limit <n>] [--within <folder>]
```

| Opción | Efecto |
| --- | --- |
| `--deep` | Sigue las llamadas más allá de un paso |
| `--tests` | Cuenta también las llamadas en los tests |
| `--limit <n>` | Máximo de resultados que se imprimen (por defecto: 30) |
| `--within <folder>` | Sigue solo llamadas desde o hacia funciones de esta carpeta |

Ejemplo:

```console
sharedgraph callers parseConfig --deep --tests
```

```text
callers of parseConfig (graph 728eb864a9, 0 behind)
loadConfig src/config.js:6
checkParse test/config.test.js:4
2 startServer src/server.js:4 via loadConfig
3 main src/app.js:4 via startServer
= 4 results
```

Códigos de salida: `0` respondido, también si no se encuentra nada o el grafo va por detrás; `1` ha fallado; `2` uso incorrecto; `3` no hay grafo.

### `sharedgraph calls` {#sharedgraph-calls}

Lista a qué llama una función.

```text
sharedgraph calls <name[@file]> [--deep] [--tests] [--limit <n>] [--within <folder>]
```

| Opción | Efecto |
| --- | --- |
| `--deep` | Sigue las llamadas más allá de un paso |
| `--tests` | Cuenta también las llamadas en los tests |
| `--limit <n>` | Máximo de resultados que se imprimen (por defecto: 30) |
| `--within <folder>` | Sigue solo llamadas desde o hacia funciones de esta carpeta |

Ejemplo:

```console
sharedgraph calls main@src/app.js --deep
```

```text
calls of main@src/app.js (graph 728eb864a9, 0 behind)
startServer src/server.js:3 (called at src/app.js:4)
2 loadConfig src/config.js:5 (called at src/server.js:4) via startServer
2 listen src/server.js:8 (called at src/server.js:5) via startServer
3 parseConfig src/config.js:1 (called at src/config.js:6) via loadConfig
= 4 results, tests left out
```

Códigos de salida: `0` respondido, también si no se encuentra nada o el grafo va por detrás; `1` ha fallado; `2` uso incorrecto; `3` no hay grafo.

### `sharedgraph path` {#sharedgraph-path}

Muestra la cadena de llamadas más corta de una función a otra.

```text
sharedgraph path <from> <to> [--within <folder>]
```

| Opción | Efecto |
| --- | --- |
| `--within <folder>` | Sigue solo llamadas desde o hacia funciones de esta carpeta |

Ejemplo:

```console
sharedgraph path main parseConfig
```

```text
path from main to parseConfig (graph 728eb864a9, 0 behind)
main src/app.js:3
-> startServer src/server.js:3 (called at src/app.js:4)
-> loadConfig src/config.js:5 (called at src/server.js:4)
-> parseConfig src/config.js:1 (called at src/config.js:6)
```

Códigos de salida: `0` respondido, también si no se encuentra nada o el grafo va por detrás; `1` ha fallado; `2` uso incorrecto; `3` no hay grafo.

### `sharedgraph impact` {#sharedgraph-impact}

Muestra a quién afecta cambiar una función o un tipo. Consulta [Grupos e impacto](../guides/groups-and-impact.md).

```text
sharedgraph impact <name[@file]> [--group <name>] [--depth <n>] [--limit <n>] [--within <folder>]
```

| Opción | Efecto |
| --- | --- |
| `--group <name>` | Lee también los grafos de los demás proyectos de un grupo |
| `--depth <n>` | Paso más lejano que se sigue (por defecto: 5) |
| `--limit <n>` | Máximo de resultados de cada lista (por defecto: 30) |
| `--within <folder>` | Sigue solo llamadas desde o hacia funciones de esta carpeta |

Ejemplo:

```console
sharedgraph impact parseConfig
```

```text
impact of parseConfig (graph 728eb864a9, 0 behind)
1 loadConfig src/config.js:6
2 startServer src/server.js:4 via loadConfig
3 main src/app.js:4 via startServer
tests:
1 checkParse test/config.test.js:4
= 3 callers within 5 steps, 1 in tests
```

Códigos de salida: `0` respondido, también si no se encuentra nada o el grafo va por detrás; `1` ha fallado; `2` uso incorrecto; `3` no hay grafo.

### `sharedgraph stats` {#sharedgraph-stats}

Muestra las [preguntas hechas](configuration.md#local-counts) en este equipo. Los contadores no salen de él.

```text
sharedgraph stats [--reset] [--dry-run]
```

| Opción | Efecto |
| --- | --- |
| `--reset` | Borra los contadores |
| `--dry-run` | Con `--reset`, no cambia nada |

Ejemplo:

```console
sharedgraph stats
```

```text
10 questions (callers 6, calls 1, path 1, impact 2) since 2026-12-28T09:08:29.409Z
github.com/acme/app: 8 questions (callers 5, calls 1, path 1, impact 1); graph 728eb864a9, 10 nodes, 17 edges, 2264 bytes, built 0 days ago
github.com/acme/core: 2 questions (callers 1, impact 1); graph 5caa9d3f3a, 8 nodes, 6 edges, 1762 bytes, built 0 days ago
github.com/acme/shop: 0 questions; graph 80e1229e01, 12 nodes, 11 edges, 2056 bytes, built 0 days ago
Kept in ~/.sharedgraph/stats.json
```

Códigos de salida: `0` hecho, `1` ha fallado, `2` uso incorrecto.

### `sharedgraph measure` {#sharedgraph-measure}

Hace a Claude Code las mismas preguntas con y sin el grafo y compara. Necesita el comando `claude`, lee un [fichero de preguntas](configuration.md#question-file), muestra el número de ejecuciones y el límite de gasto, y pregunta antes de ejecutar.

```text
sharedgraph measure <questions.yml> --out <folder> --model <model> --max-usd <amount> [--repeat <n>] [--mode <mode>]... [--held-out only|exclude] [--yes] [--dry-run]
```

| Opción | Efecto |
| --- | --- |
| `--out <folder>` | Dónde se escriben los resultados |
| `--model <model>` | Modelo de Claude que responde las preguntas |
| `--max-usd <amount>` | Se detiene antes de gastar más de esto |
| `--repeat <n>` | Veces que se hace cada pregunta (por defecto: 1) |
| `--mode <mode>` | `none`, `engine` o `sharedgraph`; puede repetirse (por defecto: todos) |
| `--held-out only\|exclude` | Ejecuta solo las preguntas reservadas, o las deja fuera |
| `--yes` | Ejecuta sin pedir confirmación |
| `--dry-run` | Muestra el plan y no ejecuta nada |

Ejemplo:

```console
sharedgraph measure questions.yml --out out --model haiku --max-usd 1 --dry-run
```

```text
{
  "runs": 3,
  "questions": 1,
  "modes": [
    "none",
    "engine",
    "sharedgraph"
  ],
  "repeat": 1,
  "model": "haiku",
  "maxUsd": 1,
  "maxUsdPerRun": 0.3333
}
Dry run: nothing was run.
```

Códigos de salida: `0` hecho, `1` ha fallado, `2` uso incorrecto.

### `sharedgraph hook session-start` {#sharedgraph-hook-session-start}

Imprime lo que se le dice a un agente al empezar una sesión. Lo ejecuta el [plugin de Claude Code](../guides/claude-code.md).

```text
sharedgraph hook session-start
```

Ejemplo:

```console
sharedgraph hook session-start
```

```text
Sharedgraph has a code graph of this project (commit d52eb9b774, built less than an hour ago).
Who calls a function: sharedgraph callers <name[@file]> [--deep]
What a function calls: sharedgraph calls <name[@file]> [--deep]
How one function reaches another: sharedgraph path <from> <to>
For anything else, search the files.
```

Códigos de salida: Siempre `0`.
