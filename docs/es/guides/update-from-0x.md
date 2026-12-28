---
title: Actualizar desde 0.x
description: Qué sigue funcionando al actualizar a 1.0 y qué puede que tengas que hacer.
---

# Actualizar desde 0.x { #update-from-0x }

No hay que convertir nada. Los almacenes, los grafos publicados, las copias locales,
`sharedgraph.yml`, `config.yml`, las entradas que `setup` añadió a los agentes y las tareas que
escribió `init --ci`, de cualquier versión desde 0.1.0, siguen funcionando.

## Actualiza { #update }

1. Comprueba Git: hace falta 2.38 o posterior.

    ```console
    git --version
    ```

2. Instala la 1.0.0.

    ```console
    npm install --global sharedgraph@1.0.0
    ```

3. Ejecuta `sharedgraph doctor`.

## Lo que puede que tengas que hacer { #what-you-may-have-to-do }

- **Tarea programada.** Sigue instalando la versión que la escribió. Para cambiarla, ejecuta otra
  vez `sharedgraph init <store-url> --ci github` (o `gitlab`, `gitea`).
- **Firmas obligatorias.** Con la política `require`, las copias descargadas por versiones
  anteriores cuentan como no verificadas: las consultas fallan con `signature.missing` hasta que
  ejecutes `sharedgraph pull` (o `pull --under <folder>`).
- **Clave de firma.** `SHAREDGRAPH_SIGNING_KEY` admite una ruta absoluta o que empiece por `~/`,
  y `signing.key` una ruta absoluta; lo demás se rechaza.
- **Agentes.** Si la 1.0 queda instalada en otra carpeta o usa otro Node.js que antes, ejecuta
  `sharedgraph setup` otra vez. Actualiza el plugin de Claude Code desde `/plugin`.
- **Scripts que ejecutan `sync` o `site`.** Un proyecto que el almacén no lista ahora falla con
  `project.unknown` y código 1; antes era `usage.invalid` y código 2.
- **Scripts que ejecutan `pull --dry-run`.** Ahora falla como `pull`: sin almacén o sin grafo
  publicado, con `graph.missing` y código 3. Un proyecto que el almacén no lista ya no se rechaza
  cuando hay un grafo con su nombre.
- **Scripts que leen `--json`.** Han cambiado estas claves y valores:

    | Comando | Antes | Ahora |
    | --- | --- | --- |
    | `add`, `remove`, `publish` | `name` | `project` |
    | `site` | `projects[].name` | `projects[].project` |
    | `site` | `projects[].engine` como `"graphify 0.9.134"` | `{ "id": "graphify", "version": "0.9.134" }` |
    | `setup`, `uninstall` | `claude-code` en `agents[].id` | `claude` |

- **`sync --only`** sigue funcionando. La opción ahora es `--project`, como en `site`.
- **Programas que importan el paquete.** Estas exportaciones ya no existen:

    | Retirado | En su lugar |
    | --- | --- |
    | `readUserConfig`, `writeUserConfig` | Lee y escribe `config.yml` en la carpeta de Sharedgraph |
    | `home`, `graphDir` | Ejecuta `sharedgraph status --json` para el grafo de un proyecto; la carpeta es `SHAREDGRAPH_HOME` o `~/.sharedgraph` |
    | `currentProject` | Ejecuta `git remote get-url origin` y pasa la dirección a `parseRemote` |
    | `knownRoots`, `rememberRoot` | Nada: servían al propio Sharedgraph |
    | Tipos distintos de los de la [entrada principal](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.0.0/src/index.ts) | Declara los tuyos; las formas de las respuestas `--json` son [estables](../reference/compatibility.md) |

Consulta el [registro de cambios](../project/changelog.md) para ver todo lo que ha cambiado.
