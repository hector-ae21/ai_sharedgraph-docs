---
title: Guardar un grafo de cada rama protegida
description: Elige qué ramas de un proyecto tienen grafo, cómo las añade y las quita sync y cuál usa una pregunta.
---

# Guardar un grafo de cada rama protegida { #keep-a-graph-for-each-protected-branch }

Un almacén de una sola rama, que es lo que crea `init` desde la 1.1.0, puede guardar el grafo de
más ramas que la listada de cada proyecto. Un almacén creado con la 1.0 hay que
[pasarlo](move-to-one-branch.md) antes.

## Elige las ramas { #choose-the-branches }

`branches` en `sharedgraph.yml` dice qué otras ramas tienen grafo, para todo el almacén o para
un proyecto:

```yaml title="sharedgraph.yml"
version: 1
layout: folders
branches: protected
projects:
  app:
    url: https://github.com/acme/app.git
    branch: main
  shop:
    url: https://github.com/acme/shop.git
    branch: main
    branches: ['release/*', MOODLE_405_STABLE]
    maxBranches: 30
```

| Valor de `branches` | Ramas con grafo |
| --- | --- |
| Sin definir | Solo la rama listada |
| `protected` | La rama listada y las que GitHub o GitLab marcan como protegidas |
| Una lista | La rama listada y las que coinciden con un nombre o un patrón. `*` coincide con cualquier carácter, `/` incluido |

`init` escribe `branches: protected` en un almacén nuevo. `add --branches` lo define para un
proyecto:

```console
sharedgraph add https://github.com/acme/shop.git --branch main --branches 'release/*'
```

## Mantén los grafos al día { #keep-them-up-to-date }

`sync` construye las ramas cuya punta no coincide con su grafo. Dos ramas en el mismo commit se
construyen una vez. Mira antes qué haría:

```console
sharedgraph sync --dry-run
```

```text
current api main 640a9d7564
current app main f3633cd0a1
would publish app release/1.0 4fae661029
current core main 369bfd2a3a
current shop main ddcf1f1c43
4 projects, 5 graphs: 1 to publish, 4 up to date, 0 failed
```

Cuando se borra una rama, o deja de estar elegida, el siguiente `sync` quita su grafo:

```text
current api main 640a9d7564
current app main f3633cd0a1
removed app release/1.0
current core main 369bfd2a3a
current shop main ddcf1f1c43
4 projects, 5 graphs: 0 published, 1 removed, 4 up to date, 0 failed
```

No se quita nada cuando no se puede leer entera la lista de ramas: el servidor no responde,
rechaza la petición o no nombra ninguna rama protegida. Con `--keep-removed` no se quita nada. La
rama listada conserva su grafo aunque el repositorio pierda la rama.

Un proyecto tiene como mucho 20 ramas con grafo, o `maxBranches`, hasta 100. Por encima se toman
la listada y las de commits más recientes, con un aviso.

## Ramas sin nada que analizar { #branches-with-nothing-to-analyze }

Una rama elegida puede no tener nada que el motor lea: solo un `README.md`, por ejemplo, o nada que
quede tras las exclusiones. `sync` la muestra como `empty`, y no es un fallo. Aquí `release/2.0`
solo tiene un `README.md`:

```text
published app main 193ae91f28
published app release/1.0 193ae91f28
empty app release/2.0 b966e9ba81
1 project, 3 graphs: 2 published, 0 up to date, 1 empty, 0 failed
```

Cuando una rama que tenía grafo se queda sin nada que analizar, `sync` quita ese grafo, en las
mismas condiciones que el de una rama que deja de estar elegida. Aquí se borró el código de
`release/1.0`:

```text
current app main 193ae91f28
empty app release/1.0 9aa4414b76
removed app release/1.0
empty app release/2.0 b966e9ba81
1 project, 3 graphs: 0 published, 1 removed, 1 up to date, 2 empty, 0 failed
```

Una rama vacía no tiene grafo con el que comparar, así que cada ejecución la vuelve a mirar. Una
ejecución con `--dry-run` no construye nada, así que la muestra como una que publicaría. En la rama
listada, no tener nada que analizar es un fallo.

## Lee la lista de ramas protegidas { #read-the-list-of-protected-branches }

Sharedgraph pregunta a la API de GitHub, GitHub Enterprise o GitLab por HTTPS, con la credencial
que Git ya tiene para ese servidor, o con `SHAREDGRAPH_READ_TOKEN` en una tarea programada. Nunca
te la pide.

| Servidor | Qué necesita el token |
| --- | --- |
| GitHub | Lectura del contenido del repositorio (token de grano fino) |
| GitLab | `read_api` y `read_repository` |

En otro servidor, lista las ramas por nombre o por patrón.

## Qué grafo responde { #which-graph-answers }

`pull` trae todas las ramas publicadas, o una con `--branch`. Una pregunta usa, en este orden:

1. El grafo que construiste del commit actual.
2. El grafo de la rama actual.
3. La rama publicada con el ancestro común con `HEAD` más cercano, la listada en caso de empate.

La respuesta dice cuál ha usado:

```console
sharedgraph callers parseConfig
```

```text
graph: branch release/1.0 at 4fae661029, the nearest to the current branch
callers of parseConfig (graph 4fae661029, 1 behind)
appMain src/app.js:4
= 1 result, tests left out
```

`build` guarda el grafo de una rama que el almacén no elige solo en tu equipo. Desaparece cuando
borras la rama. Para los [enlaces entre proyectos](groups-and-impact.md), el otro proyecto responde
con su grafo de la rama del mismo nombre cuando está publicada, y con el de su rama listada en
otro caso.
