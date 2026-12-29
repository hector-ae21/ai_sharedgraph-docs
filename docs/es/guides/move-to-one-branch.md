---
title: Pasar un almacén a una sola rama
description: Pasa un almacén creado con la 1.0 a una sola rama con una carpeta por grafo, sin construir ni firmar de nuevo.
---

# Pasar un almacén a una sola rama { #move-a-store-to-one-branch }

Un almacén creado con Sharedgraph 1.0 tiene una rama `graph/<project>` por cada grafo, y la 1.1
sigue funcionando con él. Los almacenes nuevos guardan todos los grafos en una sola rama,
`graphs`. Pasar un almacén antiguo es opcional. Lo necesitas para guardar
[un grafo de cada rama protegida](protected-branches.md).

## Antes de empezar { #before-you-start }

- Instala la 1.2.0 en todos los equipos que usen el almacén. La 1.0.x no puede usar un almacén ya
  cambiado. Falla así:

    ```text
    config.invalid: sharedgraph.yml: unknown key "layout"; expected version, defaults, projects, signatures, allow, groups
    hint: Fix the file and run the command again.
    ```

- Necesitas permiso para hacer push al almacén, incluido borrar sus ramas `graph/*`.

## Pásalo { #move-it }

1. Mira qué cambiaría.

    ```console
    sharedgraph migrate https://github.com/acme/graphs.git --dry-run
    ```

    ```text
    would copy api main to api/@main
    would copy app main to app/@main
    would copy core main to core/@main
    would copy shop main to shop/@main
    would copy web main to web/@main
    would set layout: folders in sharedgraph.yml
    would delete graph/api
    would delete graph/app
    would delete graph/core
    would delete graph/shop
    would delete graph/web
    5 graphs to copy, 5 branches to delete
    A scheduled job written by an older version has to be written again:
      sharedgraph init https://github.com/acme/graphs.git --ci <platform>
    ```

2. Pásalo. El comando no pregunta nada.

    ```console
    sharedgraph migrate https://github.com/acme/graphs.git
    ```

    Los grafos se copian tal como están, sin construirlos ni firmarlos de nuevo. Una rama se
    borra solo cuando su copia tiene los mismos ficheros. Un grafo que alguien publique mientras
    se ejecuta el comando no se pierde: el comando vuelve a leer las ramas antes de borrarlas. Una
    rama que no se puede leer se queda, y el comando dice por qué.

3. Escribe de nuevo la tarea programada, si el almacén tiene una, para que instale la 1.2.0:

    ```console
    sharedgraph init https://github.com/acme/graphs.git --ci github
    ```

## Opciones { #options }

| Opción | Efecto |
| --- | --- |
| `--branches protected` | Guarda además un grafo de cada rama protegida |
| `--keep-branches` | Deja las ramas `graph/*` en el almacén |
| `--dry-run` | Muestra qué cambiaría y no cambia nada |

## Si se interrumpe { #if-it-stops }

Ejecútalo otra vez. Copia solo lo que falte, y en un almacén ya cambiado no cambia nada. Las
copias que tengan los equipos siguen funcionando.
