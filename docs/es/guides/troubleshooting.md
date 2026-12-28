---
title: Resolución de problemas
description: Qué significan las situaciones y los mensajes de error habituales de Sharedgraph y qué hacer.
---

# Resolución de problemas { #troubleshooting }

Empieza con `sharedgraph doctor`, que comprueba Node.js, Git, la carpeta de Sharedgraph,
`config.yml`, el motor, los agentes, el proyecto, su almacén y el grafo local.

Con `--json`, un fallo se escribe también en la salida estándar, con su `code`, `message` y
`hint`. Consulta [Códigos de salida](../reference/exit-codes.md#error-codes).

## No aparece nada al empezar una sesión { #nothing-appears-when-a-session-starts }

Es la respuesta esperada cuando la carpeta no es un proyecto o cuando aún no hay copia local de
su grafo. Compruébalo con `sharedgraph status`. Consulta
[Qué grafo se usa](which-graph-is-used.md).

## Esta carpeta no es un proyecto { #this-folder-is-not-a-project }

```text
project.unknown: This folder is not a project.
hint: Run it inside a Git repository with a commit and an origin remote.
```

Ejecuta el comando dentro de un repositorio así, o añade `-C <folder>`.

## No hay grafo publicado { #no-graph-is-published }

```text
graph.missing: No graph is published for github.com/acme/scratch.
hint: Build and publish one with sharedgraph build and sharedgraph publish.
```

`status` sugiere el paso siguiente para este proyecto: `add` si el almacén no lo lista, y si no,
`build` o `pull`.

## Un almacén recién creado no se encuentra { #a-store-was-just-created-and-is-not-found }

Un almacén que falta se recuerda un día, y un acceso denegado, una hora. Ejecuta `init` con la
URL del almacén para olvidarlo al momento:

```console
sharedgraph init https://github.com/acme/graphs.git
```

Un repositorio privado y uno que no existe se ven igual:

```text
graph.missing: No graph is published for github.com/other/thing.
hint: A private repository and a missing one look the same: check that it exists and that Git can sign in to it, or set the store for this owner in config.yml.
```

## `publish` rechaza la rama { #publish-refuses-the-branch }

```text
store.conflict: Not published: the graph is from experiment, and the store lists main.
hint: Build main and publish that, or use --force.
```

Construye la rama listada y publica eso, o usa `--force`.

## `init` rechaza el repositorio { #init-refuses-the-repository }

```text
store.conflict: The repository is not empty and is not a graph store.
hint: The repository must be empty: create one without a README or any commit.
```

Crea un repositorio vacío para el almacén.

## Un grafo contiene algo que parece un secreto { #a-graph-holds-what-looks-like-a-secret }

`secrets.found` nombra el fichero y el tipo. Consulta [Secretos](secrets.md).

## Se rechaza una firma { #a-signature-is-refused }

```text
signature.untrusted: The graph is signed by a key that is not trusted.
hint: Add the public key under signing.signers in config.yml, if you trust it.
```

Con `signature.missing`, pide a quien publica que firme y después ejecuta `pull`. Con
`signature.unavailable`, instala OpenSSH 8.3 o posterior, o da la ruta de un fichero de clave y
no la clave. Consulta [Firmas](signatures.md).

## Se rechaza un modelo { #a-model-is-refused }

```text
model.denied: Nothing was sent to the gemini model.
hint: Run it again with --yes to agree without being asked.
```

Consulta [Privacidad y modelos](privacy-and-models.md).

## Falta el motor o no está admitido { #the-engine-is-missing-or-not-supported }

```text
engine.missing: The engine codebase-memory-mcp was not found.
hint: Install it, or set its path under engines in config.yml.
```

```text
engine.unsupported: graphify 0.9.46 is not supported.
hint: Install a supported version of the engine.
```

Instala una versión admitida, o indica la ruta absoluta de la correcta en `engines` dentro de
`config.yml`.

## Git es demasiado antiguo { #git-is-too-old }

`doctor` lo indica, y los comandos que necesitan Git fallan con `git.failed` y la versión
encontrada. Actualiza Git a 2.38 o posterior.

## Se ha renombrado un repositorio { #a-repository-was-renamed }

Un grafo se publica bajo la dirección de su proyecto. Cuando el repositorio se renombra y el
almacén lista su dirección nueva, `status` dice que el grafo del almacén es de la antigua y
`pull` no lo usa:

```text
store: https://github.com/acme/graphs.git has a graph of the old address github.com/acme/app; build and publish it again
```

```text
graph.missing: The published graph belongs to the old address github.com/acme/app.
hint: Run sharedgraph build and sharedgraph publish.
```

Construye y publica otra vez. `publish` sustituye el grafo antiguo y lo dice:

```text
warning: The graph in the store belonged to github.com/acme/app and was replaced.
Published app at 4c856a80e2
```

## Otro proceso tiene un bloqueo { #another-process-holds-a-lock }

`lock.busy` significa que otro comando sigue trabajando en el mismo proyecto o almacén. Espera a
que termine. La indicación nombra el fichero de bloqueo, que puedes borrar si no hay ningún
proceso de Sharedgraph en marcha.

## El fichero de configuración no es válido { #the-configuration-file-is-not-valid }

`doctor` lo indica una vez, con la clave que falla:

```text
fail  config: ~/.sharedgraph/config.yml: engines.graphify: must be the absolute path of an executable
```

Los demás comandos fallan con `config.invalid`, salvo `status`, que dice
`store: cannot be read (config.invalid)`. Corrige el fichero y ejecuta el comando de nuevo.

## `measure` no puede leer las preguntas { #measure-cannot-read-the-questions }

```text
config.invalid: Cannot read ~/code/app/nothing.yml.
hint: Check that the file exists and can be read.
```

## Una ruta es demasiado larga en Windows { #a-path-is-too-long-on-windows }

Un `SHAREDGRAPH_HOME` muy profundo puede superar el límite de ruta. Git o el motor fallan
entonces con esta indicación:

```text
hint: A path is too long. Set SHAREDGRAPH_HOME to a shorter folder.
```

Pon `SHAREDGRAPH_HOME` en una carpeta corta.

## `setup` avisa de un marketplace { #setup-reports-a-marketplace }

Claude Code ya tiene un marketplace de plugins llamado `sharedgraph` de otro origen. `setup` lo
dice:

```text
agent.failed: The plugin marketplace sharedgraph of Claude Code is ~/code/app, not hector-ae21/ai_sharedgraph.
hint: Remove it with claude plugin marketplace remove sharedgraph and run setup again.
```

Quítalo si no lo necesitas y ejecuta `setup` otra vez:

```console
claude plugin marketplace remove sharedgraph
```

## No se encuentra un símbolo { #a-symbol-is-not-found }

```text
nothingHere: not in the graph (graph 728eb864a9, 0 behind). Search the files for it instead.
```

El símbolo puede ser más nuevo que el grafo, o el grafo puede no cubrir ese fichero.

## La respuesta lista resultados `unresolved` { #answers-list-unresolved-hits }

Una llamada que puede o no ser a esa función se lista aparte en lugar de descartarse.
Compruébala en el fichero, o añade `@file` al nombre.
