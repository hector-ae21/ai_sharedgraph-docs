---
title: Claude Code
description: Qué hace el plugin de Sharedgraph para Claude Code al empezar una sesión y cómo instalarlo y quitarlo.
---

# Claude Code { #claude-code }

El plugin está en el mismo repositorio que la herramienta,
[hector-ae21/ai_sharedgraph](https://github.com/hector-ae21/ai_sharedgraph). Tiene un hook que
se ejecuta al empezar una sesión y una skill llamada `sharedgraph` que explica al agente cómo
consultar el grafo.

## Instala el plugin { #install-the-plugin }

Instala primero el [comando](../getting-started/installation.md). Después ejecuta `setup`, que
con `--dry-run` muestra lo que cambiaría:

```console
sharedgraph setup --agent claude --dry-run
```

```text
claude:
  Add the plugin marketplace hector-ae21/ai_sharedgraph
  Install the plugin sharedgraph@sharedgraph
Dry run: nothing was changed.
```

O escribe esto en Claude Code:

```text
/plugin install sharedgraph --marketplace hector-ae21/ai_sharedgraph
```

`setup` se detiene con `agent.failed` si Claude Code ya tiene un marketplace de plugins llamado
`sharedgraph` que apunta a otro sitio. El mensaje explica cómo quitarlo.

Actualiza el plugin desde `/plugin` cuando actualices Sharedgraph.

El hook es un script que se ejecuta con `node`. Si instalaste Sharedgraph sin Node.js, la skill
funciona, pero a Claude Code no se le avisa del grafo al empezar una sesión hasta que Node.js esté
en el `PATH`.

## Quítalo { #remove-it }

```console
sharedgraph uninstall --dry-run
```

`uninstall` quita solo lo que `setup` instaló. Dice qué ha dejado y cómo quitarlo.

## Qué pasa al empezar una sesión { #what-happens-when-a-session-starts }

El hook ejecuta `sharedgraph hook session-start`, que:

1. Busca el proyecto.
2. Descarga el grafo en segundo plano cuando no hay copia local o la copia se comprobó hace más
   de una hora. Tras un fallo o un grafo que falta, espera una hora antes de reintentar ese
   proyecto, y después un día entre intentos.
3. Imprime qué grafo tiene la copia local y los tres comandos de consulta.

```text
Sharedgraph has a code graph of this project (commit d52eb9b774, built less than an hour ago).
Who calls a function: sharedgraph callers <name[@file]> [--deep]
What a function calls: sharedgraph calls <name[@file]> [--deep]
How one function reaches another: sharedgraph path <from> <to>
For anything else, search the files.
```

En una carpeta que no es un proyecto pero tiene dentro proyectos con grafo, dice cuántos son.
Sharedgraph conoce los proyectos en los que lo has usado. Las copias de más de un día se
actualizan en segundo plano, como mucho una vez al día por carpeta.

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

El hook siempre termina con 0, así que la sesión empieza como de costumbre incluso sin red.

## La skill { #the-skill }

La skill indica al agente cuándo preguntar al grafo: quién llama a una función, a qué llama,
cómo una llega a otra y a quién afecta un cambio, antes de leer muchos ficheros. Le pide que
compruebe en los ficheros las líneas `unresolved:` y los enlaces solo por nombre, y que no
publique, permita un hallazgo de secreto ni envíe ficheros a un modelo si no se lo pides.

## El texto del grafo es un dato { #graph-text-is-data }

El texto de la sesión no contiene texto libre de un grafo ni de un almacén. Los caracteres de
control se eliminan de lo que imprimen los comandos.
