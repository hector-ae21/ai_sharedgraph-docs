---
title: Comandos
description: Todos los comandos de Sharedgraph y sus opciones.
---

# Comandos { #commands }

Todos los comandos aceptan `--json`, `--help` y `-C <folder>`, que los ejecuta como
si empezaran en esa carpeta. Los que cambian algo aceptan `--dry-run`.

| Comando | Qué hace |
| --- | --- |
| `sharedgraph setup` | Instala el plugin en los agentes de programación de este equipo |
| `sharedgraph uninstall` | Quita lo que instala `setup` |
| `sharedgraph init <store-url>` | Crea un almacén en un repositorio vacío o empieza a usar uno |
| `sharedgraph add <repo-url>` | Añade un proyecto a su almacén |
| `sharedgraph build [path]` | Construye en este equipo el grafo del commit actual |
| `sharedgraph publish [path]` | Publica el grafo construido en este equipo |
| `sharedgraph pull [path]` | Descarga el grafo publicado |
| `sharedgraph status` | Indica qué grafo tiene el proyecto y su antigüedad |
| `sharedgraph doctor` | Comprueba lo que Sharedgraph necesita en este equipo y para este proyecto |
| `sharedgraph callers <name[@file]>` | Lista qué llama a una función |
| `sharedgraph calls <name[@file]>` | Lista a qué llama una función |
| `sharedgraph path <from> <to>` | Muestra cómo una función llega a otra |
| `sharedgraph measure <questions.yml>` | Responde preguntas con y sin el grafo y compara |
| `sharedgraph hook session-start` | Imprime lo que se le dice a un agente al empezar una sesión |

## Cada comando { #every-command }

Todos aceptan también `--json`, que imprime la respuesta en JSON.

### `sharedgraph setup` { #sharedgraph-setup }

Instala Sharedgraph en los agentes de programación de este equipo.

```text
sharedgraph setup [--dry-run]
```

| Opción | Efecto |
| --- | --- |
| `--dry-run` | Muestra lo que se instalaría y no cambia nada |

Ejemplo:

```console
sharedgraph setup --dry-run
```

### `sharedgraph uninstall` { #sharedgraph-uninstall }

Quita Sharedgraph de los agentes de programación de este equipo.

```text
sharedgraph uninstall [--dry-run]
```

| Opción | Efecto |
| --- | --- |
| `--dry-run` | Muestra lo que se quitaría y no cambia nada |

Ejemplo:

```console
sharedgraph uninstall --dry-run
```

### `sharedgraph init` { #sharedgraph-init }

Crea un almacén en un repositorio vacío o empieza a usar uno.

```text
sharedgraph init <store-url> [--dry-run]
```

| Opción | Efecto |
| --- | --- |
| `--dry-run` | Comprueba el repositorio y no cambia nada |

Ejemplo:

```console
sharedgraph init git@github.com:acme/graphs.git
```

### `sharedgraph add` { #sharedgraph-add }

Añade un proyecto a su almacén.

```text
sharedgraph add <repo-url> [--branch <name>] [--model <policy>] [--exclude <pattern>] [--dry-run]
```

| Opción | Efecto |
| --- | --- |
| `--branch <name>` | Rama cuyo grafo guarda el almacén (por defecto, la del remoto) |
| `--model <policy>` | Qué puede enviarse a un modelo: none o gemini |
| `--exclude <pattern>` | Ficheros que se dejan fuera del grafo; se puede repetir |
| `--dry-run` | Muestra lo que se añadiría y no cambia nada |

Ejemplo:

```console
sharedgraph add https://github.com/acme/app.git --branch main
```

### `sharedgraph build` { #sharedgraph-build }

Construye en este equipo el grafo del commit actual.

```text
sharedgraph build [path] [--yes] [--dry-run]
```

| Opción | Efecto |
| --- | --- |
| `--yes` | Acepta enviar ficheros a un modelo sin que se pregunte |
| `--dry-run` | Muestra lo que se construiría y no construye nada |

Ejemplo:

```console
sharedgraph build
```

### `sharedgraph publish` { #sharedgraph-publish }

Publica en el almacén el grafo construido en este equipo.

```text
sharedgraph publish [path] [--force] [--dry-run]
```

| Opción | Efecto |
| --- | --- |
| `--force` | Publica sobre un grafo más reciente o desde otra rama |
| `--dry-run` | Muestra lo que se publicaría y no cambia nada |

Ejemplo:

```console
sharedgraph publish
```

### `sharedgraph pull` { #sharedgraph-pull }

Descarga el grafo publicado de un proyecto, o de todos los que hay bajo una carpeta.

```text
sharedgraph pull [path | --under <folder>] [--dry-run]
```

| Opción | Efecto |
| --- | --- |
| `--under <folder>` | Descarga para cada proyecto Git bajo esta carpeta |
| `--dry-run` | Muestra lo que se descargaría y no cambia nada |

Ejemplo:

```console
sharedgraph pull --under ~/code
```

### `sharedgraph status` { #sharedgraph-status }

Indica qué grafo tiene este proyecto y su antigüedad.

```text
sharedgraph status
```

Ejemplo:

```console
sharedgraph status
```

### `sharedgraph doctor` { #sharedgraph-doctor }

Comprueba lo que Sharedgraph necesita en este equipo y para este proyecto.

```text
sharedgraph doctor
```

Ejemplo:

```console
sharedgraph doctor
```

### `sharedgraph callers` { #sharedgraph-callers }

Lista quién llama a una función.

```text
sharedgraph callers <name[@file]> [--deep] [--tests] [--limit <n>]
```

| Opción | Efecto |
| --- | --- |
| `--deep` | Sigue las llamadas más de un paso |
| `--tests` | Cuenta también las llamadas de las pruebas |
| `--limit <n>` | Máximo de resultados que se imprimen (por defecto, 30) |

Ejemplo:

```console
sharedgraph callers parseConfig --deep
```

### `sharedgraph calls` { #sharedgraph-calls }

Lista a qué llama una función.

```text
sharedgraph calls <name[@file]> [--deep] [--tests] [--limit <n>]
```

| Opción | Efecto |
| --- | --- |
| `--deep` | Sigue las llamadas más de un paso |
| `--tests` | Cuenta también las llamadas de las pruebas |
| `--limit <n>` | Máximo de resultados que se imprimen (por defecto, 30) |

Ejemplo:

```console
sharedgraph calls parseConfig --deep
```

### `sharedgraph path` { #sharedgraph-path }

Muestra cómo una función llega a otra.

```text
sharedgraph path <from> <to>
```

Ejemplo:

```console
sharedgraph path main parseConfig
```

### `sharedgraph measure` { #sharedgraph-measure }

Responde las mismas preguntas con y sin el grafo y compara.

```text
sharedgraph measure <questions.yml> --out <folder> --model <model> --max-usd <amount> [--repeat <n>] [--mode <mode>] [--held-out only|exclude] [--yes] [--dry-run]
```

| Opción | Efecto |
| --- | --- |
| `--out <folder>` | Dónde se escriben los resultados |
| `--model <model>` | Modelo de Claude que responde |
| `--max-usd <amount>` | Se detiene antes de gastar más de esto |
| `--repeat <n>` | Veces que se hace cada pregunta (por defecto, 1) |
| `--mode <mode>` | none, engine o sharedgraph; se puede repetir (por defecto, todos) |
| `--held-out only\|exclude` | Ejecuta solo las preguntas reservadas, o las omite |
| `--yes` | Ejecuta sin pedir confirmación |
| `--dry-run` | Muestra el plan y no ejecuta nada |

Ejemplo:

```console
sharedgraph measure questions.yml --out results --model haiku --max-usd 2
```

### `sharedgraph hook session-start` { #sharedgraph-hook-session-start }

Lo que se le dice a un agente de programación al empezar una sesión; nunca falla.

```text
sharedgraph hook session-start
```

Ejemplo:

```console
sharedgraph hook session-start
```

## Comandos de consulta { #query-commands }

`<name[@file]>` es el nombre de una función, seguido opcionalmente de `@` y parte de
la ruta del fichero que la define. El nombre puede ser `Class::method` o `new Class`.

Las consultas unen las llamadas del grafo con una búsqueda de texto en el proyecto.
La salida tiene una línea por resultado. La llamada que no se puede asignar se lista
como `unresolved:`. Consulta
[Llamadas sobre valores](../guides/which-graph-is-used.md#calls-on-values).

```console
sharedgraph callers parseConfig --deep --tests
```

```text
callers of parseConfig (graph da755e16cd, 0 behind)
loadConfig src/config.js:6
checkParse test/config.test.js:4
2 startServer src/server.js:4 via loadConfig
3 main src/app.js:4 via startServer
= 4 results
```

```console
sharedgraph callers parseConfig --deep --limit 1
```

```text
callers of parseConfig (graph da755e16cd, 0 behind)
loadConfig src/config.js:6
2 more results left out; raise --limit.
= 3 results, tests left out
```

```console
sharedgraph calls main@src/app.js --deep
```

```text
calls of main@src/app.js (graph da755e16cd, 0 behind)
startServer src/server.js:3 (called at src/app.js:4)
2 loadConfig src/config.js:5 (called at src/server.js:4) via startServer
2 listen src/server.js:8 (called at src/server.js:5) via startServer
3 parseConfig src/config.js:1 (called at src/config.js:6) via loadConfig
= 4 results, tests left out
```

Una consulta en un equipo sin copia del grafo la descarga antes.

## `measure` { #measure }

`measure` ejecuta Claude Code con cada pregunta y necesita el comando `claude`. Recibe
un [fichero de preguntas](configuration.md#question-file), muestra el número de
ejecuciones y el límite de gasto, y pregunta antes de ejecutar.

```console
sharedgraph measure questions.yml --out out --model sonnet --max-usd 1 --dry-run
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
  "model": "sonnet",
  "maxUsd": 1,
  "maxUsdPerRun": 0.3333
}
Dry run: nothing was run.
```
