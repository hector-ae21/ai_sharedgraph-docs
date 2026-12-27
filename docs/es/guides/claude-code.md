---
title: Claude Code
description: Qué hace el plugin de Sharedgraph para Claude Code al empezar una sesión y cómo instalarlo y quitarlo.
---

# Claude Code { #claude-code }

El plugin está en el mismo repositorio que la herramienta,
[hector-ae21/ai_sharedgraph](https://github.com/hector-ae21/ai_sharedgraph). Tiene un
hook que se ejecuta al empezar una sesión y una skill que explica al agente cómo
consultar el grafo.

## Instala el plugin { #install-the-plugin }

Instala antes el [comando](../getting-started/installation.md). Después ejecuta
`setup`, que muestra sus cambios con `--dry-run`:

```console
sharedgraph setup --dry-run
```

```text
claude-code:
  Add the plugin marketplace hector-ae21/ai_sharedgraph
  Install the plugin sharedgraph@sharedgraph
Dry run: nothing was changed.
```

O escribe esto en Claude Code:

```text
/plugin install sharedgraph --marketplace hector-ae21/ai_sharedgraph
```

`setup` se detiene con `agent.failed` si Claude Code ya tiene un marketplace de
plugins llamado `sharedgraph` que apunta a otro sitio. El mensaje dice cómo quitarlo.

## Quítalo { #remove-it }

```console
sharedgraph uninstall --dry-run
```

`uninstall` quita solo lo que instaló `setup`. Dice qué ha dejado y cómo quitarlo.
Por ejemplo, con un marketplace que `setup` no añadió:

```text
claude-code: Left the plugin marketplace sharedgraph: setup did not add it. To remove it: claude plugin marketplace remove sharedgraph
Nothing to remove.
Settings and local copies stay in ~/.sharedgraph; delete it to remove them.
Dry run: nothing was changed.
```

## Qué pasa al empezar una sesión { #what-happens-when-a-session-starts }

El hook ejecuta `sharedgraph hook session-start`, que:

1. Encuentra el proyecto.
2. Descarga el grafo en segundo plano cuando no hay copia local o la copia se
   comprobó hace más de una hora.
3. Imprime qué grafo tiene la copia local y los tres comandos de consulta.

```text
Sharedgraph has a code graph of this project (commit da755e16cd, built less than an hour ago).
Who calls a function: sharedgraph callers <name[@file]> [--deep]
What a function calls: sharedgraph calls <name[@file]> [--deep]
How one function reaches another: sharedgraph path <from> <to>
For anything else, search the files.
```

En una carpeta que no es un proyecto pero tiene debajo proyectos con grafo, indica
cuántos. Sharedgraph conoce los proyectos en los que lo has usado. Las copias de más
de un día se actualizan en segundo plano, como mucho una vez al día para esa carpeta.

```text
Sharedgraph has a code graph for 1 project below this folder; pick one with -C <project folder>.
Who calls a function: sharedgraph -C <project folder> callers <name[@file]> [--deep]
What a function calls: sharedgraph -C <project folder> calls <name[@file]> [--deep]
How one function reaches another: sharedgraph -C <project folder> path <from> <to>
For anything else, search the files.
```

| Situación | Qué imprime |
| --- | --- |
| Aún no hay copia local de un grafo | Nada |
| El comando no está instalado | Una línea, una vez al día |
| El hook falla | Nada |

El hook siempre termina con 0, así que la sesión empieza como siempre aunque no
haya red.

## El texto del grafo es un dato { #graph-text-is-data }

El texto de sesión no contiene texto libre de un grafo ni de un almacén. A lo que
imprimen los comandos se le quitan los caracteres de control.
