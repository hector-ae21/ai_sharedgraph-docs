---
title: Mantener los grafos al día
description: Publica el grafo de cada proyecto cuya rama se haya movido, a mano o desde una tarea programada.
---

# Mantener los grafos al día { #keep-graphs-up-to-date }

`sync` publica el grafo de cada proyecto que lista el almacén y cuya rama ya no está en el
commit del grafo publicado. Necesitas permiso para hacer push al almacén, y el motor en el
equipo que lo ejecuta.

## Publica lo que se ha movido { #publish-what-moved }

1. Mira qué se publicaría. No se construye nada.

    ```console
    sharedgraph sync --dry-run
    ```

    ```text
    would publish app d52eb9b774
    current core 5caa9d3f3a
    current shop 80e1229e01
    3 projects: 1 to publish, 2 up to date, 0 failed
    ```

2. Publícalo.

    ```console
    sharedgraph sync
    ```

    ```text
    published app d52eb9b774
    current core 5caa9d3f3a
    current shop 80e1229e01
    3 projects: 1 published, 2 up to date, 0 failed
    ```

Cada grafo se construye desde una copia superficial en la carpeta de Sharedgraph, dos a la vez
salvo que indiques `--max`. Un proyecto que falla no detiene a los demás: el comando lista qué
ha pasado con cada uno y termina con 1. El almacén sigue a la rama, también cuando la rama
retrocede.

`--project` elige proyectos y puede repetirse. `--store <url>` indica otro almacén;
`sharedgraph sync <url>` hace lo mismo, y las tareas programadas usan esa forma. Un proyecto
cuyo modelo es `gemini` o `claude` solo se construye con `sync --yes`.

En un almacén que guarda [más ramas](protected-branches.md), `sync` hace lo mismo con cada rama
elegida, y quita el grafo de una rama que ya no existe o que ha dejado de estar elegida. Una rama
elegida [sin nada que analizar](protected-branches.md#branches-with-nothing-to-analyze) aparece
como `empty` y no es un fallo.

## Publica de nuevo sin que la rama se haya movido { #publish-again-when-the-branch-did-not-move }

Una versión nueva del motor, otro modelo o una exclusión nueva se aplican cuando la rama se
mueve. Para publicarlo ya:

```console
sharedgraph sync --full --project app
```

```text
published app d52eb9b774
1 project: 1 published, 0 up to date, 0 failed
```

## Limita una pregunta a una carpeta { #limit-a-question-to-one-folder }

`--within <folder>` limita `callers`, `calls`, `path` e `impact` a una carpeta del proyecto. La
carpeta es relativa a donde se ejecuta el comando.

```console
sharedgraph callers parseConfig --deep --within src
```

```text
callers of parseConfig within src (graph d52eb9b774, 0 behind)
loadConfig src/config.js:6
2 startServer src/server.js:4 via loadConfig
3 main src/app.js:4 via startServer
= 3 results, tests left out
```

## Ejecútalo como tarea programada { #run-it-as-a-scheduled-job }

`init --ci github`, `gitlab` o `gitea` confirma en el repositorio del almacén una tarea que
ejecuta `sync`:

```console
sharedgraph init https://github.com/acme/graphs.git --ci github
```

```text
Already a store: using it for the projects of github.com/acme
Wrote .github/workflows/sharedgraph.yml
For private repositories, set SHAREDGRAPH_READ_TOKEN to a token that can only read them (fine-grained: Contents read) (repository secret)
To sign the graphs, set the repository secret SHAREDGRAPH_SIGNING_KEY to an SSH private key without passphrase
```

| Plataforma | Fichero que escribe | Programación |
| --- | --- | --- |
| `github` | `.github/workflows/sharedgraph.yml` | Cada seis horas, o a mano |
| `gitea` | `.gitea/workflows/sharedgraph.yml` | Cada seis horas, o a mano |
| `gitlab` | `.gitlab-ci.yml` | Crea una programación en Build > Pipeline schedules |

La tarea instala Node.js, los motores que nombra el almacén y la versión de Sharedgraph que la
escribió. No construye nada si ninguna rama se ha movido. Ejecuta `init --ci` de nuevo cuando
cambies de motor o actualices Sharedgraph: sustituye su propio fichero y deja en paz un fichero
que no escribió. GitHub solo acepta un workflow de un token con el permiso `workflow`.

La tarea no contiene ningún token, solo los nombres de las variables que los guardan:

| Variable | Qué es | Dónde se define |
| --- | --- | --- |
| `SHAREDGRAPH_READ_TOKEN` | Lee los proyectos privados | Secreto del repositorio o variable de CI/CD |
| `SHAREDGRAPH_STORE_TOKEN` | Escribe en el almacén (solo GitLab) | Variable de CI/CD |
| `SHAREDGRAPH_SIGNING_KEY` | Firma los grafos, si se define | Secreto del repositorio, o variable de CI/CD de tipo File |

GitHub y Gitea escriben en el almacén con el token de la ejecución. Da a
`SHAREDGRAPH_READ_TOKEN` un token que solo pueda leer el contenido de los proyectos privados,
como un token de acceso personal de grano fino. En GitHub puedes usar en su lugar una GitHub
App: dale acceso de lectura al contenido, instálala en los proyectos y crea su token de
instalación en un paso del workflow, como hace `actions/create-github-app-token`.

Los dos tokens solo se ofrecen al servidor que aloja el almacén, así que los proyectos de otros
servidores deben ser públicos. Los proyectos listados con una dirección SSH de ese servidor se
leen por HTTPS.
