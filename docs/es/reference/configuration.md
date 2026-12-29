---
title: Configuración
description: La configuración del almacén, los ficheros de cada equipo, las variables de entorno, los contadores locales y el fichero de preguntas.
---

# Configuración { #configuration }

## sharedgraph.yml { #sharedgraph-yml }

Está en la rama `main` del [almacén](../guides/store-repository.md).

```yaml title="sharedgraph.yml"
version: 1
defaults:
  engine: graphify
  model: none
  exclude:
    - "*.svg"
signatures: require
groups:
  web: [core, shop]
projects:
  core:
    url: https://github.com/acme/core.git
    branch: main
  shop:
    url: https://github.com/acme/shop.git
    branch: main
    model: none
```

| Clave | Significado |
| --- | --- |
| `layout` | Opcional. `folders` guarda todos los grafos en la rama `graphs`. Sin él, una rama por grafo |
| `owner` | Opcional. `host/owner` del almacén, del que salen las carpetas de los proyectos. Lo escriben `init` y `migrate` |
| `branches`, `projects.<name>.branches` | Opcional. `protected` o una lista de nombres y patrones. Consulta [Ramas protegidas](../guides/protected-branches.md) |
| `maxBranches`, `projects.<name>.maxBranches` | Opcional. Máximo de ramas con grafo por proyecto: 20, hasta 100 |
| `version` | Formato del fichero. Es `1` |
| `defaults.engine` | Motor que construye los grafos: `graphify` o `codebase-memory-mcp`. Consulta [Elegir un motor](../guides/choose-an-engine.md) |
| `defaults.model` | `none`, `local`, `gemini` o `claude`. Consulta [Privacidad y modelos](../guides/privacy-and-models.md) |
| `defaults.exclude` | Patrones de fichero que se dejan fuera de todos los grafos, con la sintaxis de `.gitignore` |
| `projects.<name>.url` | Dirección del repositorio del proyecto |
| `projects.<name>.branch` | Rama que describe el grafo |
| `projects.<name>.engine` | Opcional. Sustituye el motor por defecto en este proyecto |
| `projects.<name>.model` | Opcional. Sustituye el modelo por defecto en este proyecto |
| `projects.<name>.exclude` | Opcional. Patrones que se añaden a los de por defecto |
| `groups.<group>` | Opcional. Proyectos que [`impact --group`](../guides/groups-and-impact.md) lee juntos. Solo proyectos que liste el almacén |
| `signatures` | Opcional. `off`, `warn` o `require`. Consulta [Firmas](../guides/signatures.md) |
| `allow` | Opcional. Huellas de falsas alarmas del [escaneo de secretos](../guides/secrets.md) |

Un almacén nuevo empieza con `graphify`, `none` y estas exclusiones: `*.svg`, `*.lock`,
`package-lock.json`, `pnpm-lock.yaml`, `*.min.js`, `dist/**`, `build/**`. Las claves desconocidas
son un error. Los comandos que editan el fichero conservan sus comentarios y el orden de sus
claves. No pongas contraseñas ni tokens en una URL: usa un asistente de credenciales de Git o
SSH. La carpeta [schemas](https://github.com/hector-ae21/ai_sharedgraph/tree/v1.1.0/schemas)
contiene un JSON Schema del fichero.

## config.yml { #config-yml }

Es opcional y está en la carpeta de Sharedgraph de cada equipo.

```yaml title="config.yml"
version: 1
stores:
  github.com/acme: https://github.com/acme/code-graphs.git
engines:
  graphify: /opt/graphify/bin/graphify
signing:
  key: /home/me/.ssh/id_ed25519
  policy: warn
  policies:
    github.com/acme: require
  signers:
    alice: ssh-ed25519 AAAAC3Nza...
stats: false
```

| Clave | Significado |
| --- | --- |
| `version` | Es `1` |
| `stores.<host>/<owner>` | Almacén para los proyectos de ese propietario y de sus subgrupos. Lo añade `init` |
| `engines.<id>` | Ruta absoluta del motor |
| `signing.key` | Ruta de la clave que firma lo que publica este equipo. Absoluta, o que empiece por `~/` |
| `signing.policy` | `off` (por defecto), `warn` o `require` |
| `signing.policies.<host>/<owner>` | Política para los proyectos de un propietario |
| `signing.signers.<name>` | Claves SSH públicas en las que confías |
| `stats` | `false` desactiva los contadores locales |

## Ficheros de cada equipo { #files-on-each-computer }

Sharedgraph guarda todo en `~/.sharedgraph/`, o en el directorio que indique `SHAREDGRAPH_HOME`.

| Ruta | Contenido |
| --- | --- |
| `config.yml` | Los ajustes de arriba |
| `stores/` | Repositorios bare de los almacenes |
| `graphs/` | Grafos construidos y descargados |
| `work/` | Ficheros temporales de las construcciones |
| `locks/` | Bloqueos entre procesos |
| `backups/` | Copias de la configuración de los agentes que hace `setup` |
| `stats.json` | Los contadores locales |

Solo `config.yml` es una interfaz; el resto de la estructura puede cambiar.

## Variables de entorno { #environment-variables }

| Variable | Efecto |
| --- | --- |
| `SHAREDGRAPH_HOME` | Carpeta de Sharedgraph, en lugar de `~/.sharedgraph` |
| `SHAREDGRAPH_SIGNING_KEY` | Ruta de la clave de firma, en lugar de `signing.key`. Absoluta, o que empiece por `~/` |
| `SHAREDGRAPH_READ_TOKEN` | Solo en una [tarea programada](../guides/keep-graphs-up-to-date.md#run-it-as-a-scheduled-job): lee proyectos privados |
| `SHAREDGRAPH_STORE_TOKEN` | Solo en una tarea programada de GitLab: escribe en el almacén |
| `GEMINI_API_KEY`, `GOOGLE_API_KEY` | Clave para la política de modelo `gemini` |
| `ANTHROPIC_API_KEY` | Clave para la política de modelo `claude` |
| `OLLAMA_MODEL` | Modelo de la política `local`. Un modelo en la nube se rechaza |
| `OLLAMA_BASE_URL`, `OLLAMA_HOST` | Dirección de Ollama para `local`. Debe ser este equipo |
| `CODEX_HOME` | Carpeta de Codex para `setup`, en lugar de `~/.codex` |
| `COPILOT_HOME` | Carpeta de GitHub Copilot CLI para `setup`, en lugar de `~/.copilot` |
| `GEMINI_CLI_HOME` | Carpeta que contiene `.gemini` para `setup`, en lugar de tu carpeta personal |
| `GIT_SSH_COMMAND`, `GIT_SSH` | Si hay alguna definida, o `core.sshCommand`, Git la usa para el almacén. Si no, Sharedgraph ejecuta `ssh -o BatchMode=yes`, para que SSH no pregunte nunca |
| `GIT_CONFIG_COUNT` | Los ajustes de Git que pases así se conservan; Sharedgraph añade los suyos después |

Las variables que configuran otros modelos no se pasan al motor.

## Contadores locales { #local-counts }

`sharedgraph stats` muestra cuántas preguntas se han hecho sobre cada proyecto, por comando, y el
tamaño y la antigüedad del último grafo usado. Los contadores se guardan en `stats.json` y no se
envían a ningún sitio. Contienen nombres de proyectos, pero ninguna pregunta ni nombre de
símbolo.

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

`stats --reset` los borra, y `stats: false` en `config.yml` los desactiva.

## Fichero de preguntas { #question-file }

`measure` lee un fichero con esta forma.

```yaml title="questions.yml"
projects:
  app:
    url: https://github.com/acme/app.git
    commit: da755e16cd98f909d81971c5a9feb3a19de245eb
questions:
  - id: callers-of-parse-config
    project: app
    type: callers
    prompt: Which functions call parseConfig?
    expected:
      - loadConfig
```

| Clave | Significado |
| --- | --- |
| `projects.<name>` | Opcional. Una `url` de repositorio y un `commit` completo |
| `id` | Nombre de la pregunta |
| `project` | Un nombre de `projects`, o una carpeta relativa al fichero |
| `prompt` | Texto que se da al agente |
| `expected` | Nombres que contiene una respuesta correcta |
| `type` | Opcional. Agrupa los resultados |
| `held_out` | Opcional. `true` para una pregunta reservada |
| `evidence`, `rejected` | Opcional. Notas para quien revise las preguntas |
