---
title: Grupos e impacto
description: Averigua a quién afecta cambiar una función o un tipo, también en los demás proyectos de un grupo.
---

# Grupos e impacto { #groups-and-impact }

`impact` muestra a quién afecta cambiar una función o un tipo: todas las llamadas, las más
cercanas primero, con las de los tests aparte. Sigue cinco pasos (`--depth`) e imprime como
máximo 30 entradas de cada lista (`--limit`), diciendo cuántas ha dejado fuera.

```console
sharedgraph impact parseConfig
```

```text
impact of parseConfig (graph 728eb864a9, 0 behind)
1 loadConfig src/config.js:6
2 startServer src/server.js:4 via loadConfig
3 main src/app.js:4 via startServer
tests:
1 checkParse test/config.test.js:4
= 3 callers within 5 steps, 1 in tests
```

## Agrupa los proyectos que trabajan juntos { #group-the-projects-that-work-together }

1. Da nombre a un grupo de proyectos que liste el almacén. El grupo se crea si es nuevo.

    ```console
    sharedgraph group add web core shop
    sharedgraph group list
    ```

    ```text
    Added core, shop to the group web
    web: core, shop
    ```

2. Descarga los grafos de los otros proyectos si este equipo tiene copias antiguas: `pull` en
   cada uno, o `pull --under <folder>`. Una copia que ya está se usa tal cual.
3. Pregunta con `--group` desde un proyecto del grupo. Aquí `shop` extiende la clase `Price` de
   la biblioteca `core`:

    ```console
    sharedgraph impact Price --group web
    ```

    ```text
    impact of Price (graph 1ab6cc7437, 0 behind)
    group web
    proven links:
    1 shop: Receipt.php src/Receipt.php:5 imports Price
    1 shop: Receipt src/Receipt.php:7 inherits Price
    shop: graph 6823f190f0
    A graph holds few links between projects: search them before relying on this.
    = 0 callers within 5 steps, 0 in tests
    ```

`sharedgraph group remove web shop` saca un proyecto de un grupo, y
`sharedgraph group remove web` borra el grupo.

Los grafos de los otros proyectos se descargan como el de tu proyecto, con la misma
[política de firmas](signatures.md). Un proyecto cuyo grafo falta o se rechaza se nombra y el
resto sigue. `--within` solo limita las llamadas de tu propio proyecto.

## Qué puede decir una respuesta con grupos { #what-an-answer-with-groups-can-say }

!!! warning
    Los grafos saben poco de los enlaces entre proyectos, así que una respuesta sin ninguno no
    significa que nada se vea afectado. graphify no registra ninguna llamada a otro paquete: la
    llamada de `shop` a `Money::format` está en su código, y el grafo no la muestra.

```console
sharedgraph impact Money::format --group web
```

```text
impact of Money::format (graph 1ab6cc7437, 0 behind)
1 Price.label src/Price.php:9
group web
proven links: none found in the graphs.
shop: graph 6823f190f0
A graph holds few links between projects: search them before relying on this.
= 1 caller within 5 steps, 0 in tests
```

| Tipo | Significado |
| --- | --- |
| Enlaces probados (`proven links`) | El otro grafo escribe el nombre completo de lo que usa: clases PHP bajo un prefijo PSR-4 de tu proyecto (`use`, `extends`, `implements`, tipos de parámetro), clases Java (`import`, `extends`) y rutas `use` de Rust de tus crates. Ese uso se sigue hasta quienes lo llaman en ese proyecto. Demuestra que el nombre se usa allí, no que se llame |
| Solo el nombre (`name only`) | Algo de allí usa un nombre que el otro proyecto no define, y el grafo no dice de dónde viene. Se listan aparte y no se siguen |
| Importaciones | Ficheros que importan un paquete tuyo, sin los nombres que usan. Es todo lo que registra un grafo para JavaScript y TypeScript, y para Python y Go solo se cuentan las importaciones del paquete raíz |

Los nombres de paquete salen de `package.json`, `composer.json`, `pyproject.toml`, `Cargo.toml`
y `go.mod` cuando se construye el grafo. Ejecuta `sync --full` para añadirlos a grafos publicados
antes de 0.5.0.
