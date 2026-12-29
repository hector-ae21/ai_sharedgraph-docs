---
title: Quitar un proyecto o un grafo
description: Saca un proyecto de un almacén, borra su grafo y quita las copias de este equipo.
---

# Quitar un proyecto o un grafo { #remove-a-project-or-a-graph }

Necesitas permiso para hacer push al almacén. Ejecuta el comando desde un proyecto del almacén.

## Saca un proyecto del almacén { #take-a-project-off-the-store }

1. Mira qué se quitaría.

    ```console
    sharedgraph remove shop --dry-run
    ```

    ```text
    Would remove shop from the list
    Would delete the graph of shop (main)
    ```

2. Ejecuta `sharedgraph remove shop`. El proyecto sale de la lista y de sus grupos, un grupo que
   queda vacío se elimina y se borran sus grafos: la carpeta de cada rama en `graphs`, o la rama
   `graph/shop` en un almacén sin `layout`.

`--keep-graph` saca el proyecto de la lista y deja el grafo publicado en el almacén:

```console
sharedgraph remove shop --keep-graph --dry-run
```

```text
Would remove shop from the list
The graph of shop stays in the store
```

## Borra el grafo de una rama { #delete-the-graph-of-one-branch }

`remove <project> --branch <name>` borra ese grafo y deja el proyecto en la lista. El siguiente
`sync` lo publica de nuevo mientras el almacén elija la rama.

## Quita copias y ajustes de este equipo { #remove-copies-and-settings-from-this-computer }

`remove` cambia el almacén. Las copias que tengan otros equipos siguen allí. Para borrar lo que
tiene este equipo, borra la carpeta de Sharedgraph, `~/.sharedgraph` o `SHAREDGRAPH_HOME`,
después de `sharedgraph uninstall`.
