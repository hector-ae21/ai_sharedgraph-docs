---
title: Qué grafo se usa
description: Cómo Sharedgraph identifica un proyecto, encuentra su almacén e indica lo actual que es un grafo.
---

# Qué grafo se usa { #which-graph-is-used }

## El proyecto { #the-project }

Sharedgraph toma del remoto `origin` la identidad del proyecto. Admite direcciones
`https`, `ssh` y `git@host:path`, también con grupos anidados. Las credenciales de
la dirección se descartan y nunca se imprimen.

La identidad se escribe como `host/owner/.../name` en minúsculas. Dos clones del
mismo repositorio la comparten.

## El almacén { #the-store }

1. La entrada de tu `config.yml` para el propietario del proyecto o un grupo superior.
2. Si no la hay, el repositorio `graphs` del propietario en el mismo servidor. Con
   grupos anidados, Sharedgraph busca primero en el subgrupo y después sube hasta el
   grupo principal. Usa antes SSH cuando el remoto del proyecto usa SSH, y después
   HTTPS.

No encontrar un almacén es una respuesta normal. Un repositorio que no se encontró
se recuerda durante un día, y uno que denegó el acceso, durante una hora.

## El grafo { #the-graph }

Un grafo que construyes es enseguida la copia de este equipo, y `status` lo marca con
`built here`. `pull` solo lo sustituye por un grafo publicado que sea más reciente.

## Lo actual que es { #how-current-it-is }

Cada consulta indica de qué commit sale el grafo y cuántos commits de retraso
lleva. Los ficheros que han cambiado desde ese commit se leen solo como texto.

```console
sharedgraph status
```

```text
project: github.com/acme/app at 9aed31cfd5
graph: da755e16cd (1 commit behind), built 2026-12-27T16:58:09.173Z
engine: graphify 0.9.134, model none
size: 10 nodes, 17 edges
fetched: 2026-12-27T16:58:17.566Z
store: https://github.com/acme/graphs.git has da755e16cd
```

`status` termina con 3 cuando el grafo está desactualizado o no existe. Si no hay
grafo, propone un único paso siguiente: `init`, `add`, `build`, `pull` o `doctor`.
Con un `config.yml` no válido falla y termina con 1.

## Llamadas sobre valores { #calls-on-values }

La llamada sobre un valor cuyo tipo declarado viene de un paquete externo se deja
fuera de la respuesta. La llamada que no se puede distinguir se lista como
`unresolved:`.

## Otra carpeta { #another-folder }

`-C <folder>` ejecuta cualquier comando como si empezara en esa carpeta:

```console
sharedgraph -C ~/code/app callers parseConfig
```
