---
title: Configuración
description: La configuración del almacén, los ficheros de cada equipo y el fichero de preguntas.
---

# Configuración { #configuration }

## `sharedgraph.yml` { #sharedgraphyml }

Está en la rama `main` del [almacén](../guides/store-repository.md).

```yaml title="sharedgraph.yml"
version: 1
defaults:
  engine: graphify
  model: none
  exclude:
    - "*.svg"
projects:
  example-app:
    url: https://github.com/example-org/example-app.git
    branch: main
```

| Clave | Significado |
| --- | --- |
| `version` | Formato del fichero. Es `1` |
| `defaults.engine` | Motor que construye los grafos |
| `defaults.model` | Modelo permitido por defecto: `none` o `gemini`. Consulta [Privacidad y modelos](../guides/privacy-and-models.md) |
| `defaults.exclude` | Patrones de ficheros que se dejan fuera de todos los grafos |
| `projects.<name>.url` | Dirección del repositorio del proyecto |
| `projects.<name>.branch` | Rama que describe el grafo |
| `projects.<name>.engine` | Opcional. Sustituye el motor por defecto en este proyecto |
| `projects.<name>.model` | Opcional. Sustituye el modelo por defecto en este proyecto |
| `projects.<name>.exclude` | Opcional. Patrones que se añaden a los predeterminados |

Las claves desconocidas son errores. No pongas contraseñas ni tokens en una URL: usa
un asistente de credenciales de Git o SSH. La carpeta `schemas` del
[repositorio](https://github.com/hector-ae21/ai_sharedgraph) contiene un JSON Schema del fichero.

## Ficheros de cada equipo { #files-on-each-computer }

Sharedgraph lo guarda todo en `~/.sharedgraph/` o en el directorio que indique
`SHAREDGRAPH_HOME`.

| Ruta | Contenido |
| --- | --- |
| `config.yml` | Almacenes por servidor y propietario, y rutas de motores. Opcional |
| `stores/` | Repositorios sin árbol de trabajo de los almacenes |
| `graphs/` | Grafos construidos y descargados |
| `work/` | Ficheros temporales de las construcciones |
| `locks/` | Bloqueos entre procesos |

```yaml title="config.yml"
version: 1
stores:
  github.com/acme: https://github.com/acme/code-graphs.git
engines:
  graphify: /opt/graphify/bin/graphify
```

| Clave | Significado |
| --- | --- |
| `version` | Es `1` |
| `stores.<host>/<owner>` | Almacén para los proyectos de ese propietario y sus subgrupos |
| `engines.<id>` | Ruta absoluta del motor |

`init` añade por ti la entrada de `stores`.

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
| `projects.<name>` | Opcional. La `url` de un repositorio y el id completo de un `commit` |
| `id` | Nombre de la pregunta |
| `project` | Un nombre de `projects`, o una carpeta relativa al fichero |
| `prompt` | Texto que recibe el agente |
| `expected` | Nombres que contiene una respuesta correcta |
| `type` | Opcional. Agrupa los resultados |
| `held_out` | Opcional. `true` en una pregunta que no se usa para ajustar |
| `evidence`, `rejected` | Opcional. Notas para quien revisa las preguntas |
