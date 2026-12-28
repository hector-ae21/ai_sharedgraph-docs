---
title: Página estática de un almacén
description: Escribe una página web con los proyectos, grupos y grafos de un almacén y alójala donde quieras.
---

# Página estática de un almacén { #static-page-of-a-store }

`site` escribe una página web de un almacén: sus proyectos, con su estado, commit, fecha de
construcción y tamaño, sus grupos y, para cada grafo, un resumen, un buscador y los vecinos de
cada símbolo.

## Escribe la página { #write-the-page }

1. Indica una carpeta nueva, vacía o que contenga una página anterior.

    ```console
    sharedgraph site --out ~/graphs-page
    ```

    ```text
    note: the page holds the names of projects, branches, files and symbols, how they relate, the repository addresses and commits. It holds no source code. Anyone who can open the page can read all of it. Sharedgraph cannot tell whether the store is private: check who can open the page before you share or publish it.
    published app d52eb9b774: 12 nodes, 18 edges
    published core 5caa9d3f3a: 8 nodes, 6 edges
    published shop 80e1229e01: 12 nodes, 11 edges
    3 projects: 3 published, 0 without a graph, 0 unreadable
    Wrote ~/graphs-page
    Open ~/graphs-page/index.html in a browser
    ```

2. Abre `index.html` en un navegador, o sirve la carpeta desde un servidor web en cualquier
   ruta.

Ejecútalo desde un proyecto del almacén, o indica el almacén con `--store <url>`. `--project`
incluye solo los proyectos que nombres, y puede repetirse.

La carpeta contiene `index.html`, `assets` y `data`. La página no carga nada de otros
servidores. Sin `--out`, la carpeta es `sharedgraph-site` dentro de la actual, y el comando se
detiene si queda dentro de un árbol de trabajo de Git: solo escribe en un proyecto cuando
indicas una carpeta en él. Solo se sustituyen o borran los ficheros de la página, así que los
demás se quedan.

## Quién puede leerla { #who-can-read-it }

!!! warning
    Cualquiera que pueda abrir la página puede leer los nombres que contiene: proyectos, ramas,
    ficheros y símbolos, cómo se relacionan, direcciones de repositorios y commits. No contiene
    código fuente, y los comentarios que graphify guarda en un grafo se dejan fuera. La página
    pide a los buscadores que no la indexen, lo que no limita quién puede abrirla.

Los grafos se leen con las mismas comprobaciones y [política de firmas](signatures.md) que en
`pull`. Un proyecto cuyo grafo no se puede leer se lista como tal, y el comando termina entonces
con 1.

Para publicar la página, copia la carpeta a cualquier alojamiento web estático que controles.
Con GitHub Pages, comprueba quién podrá ver el sitio antes de publicarlo: un sitio construido
desde un repositorio privado puede ser público.
