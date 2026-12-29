---
title: Repositorio de grafos
description: La estructura del repositorio de datos y cómo Sharedgraph escribe y lee en él.
---

# Repositorio de grafos { #store-repository }

El repositorio de datos, o almacén, es un repositorio Git normal que contiene los grafos de
varios proyectos.

## Estructura { #layout }

Un almacén creado con la 1.1.0 o posterior tiene `layout: folders` y dos ramas:

| Rama | Contenido |
| --- | --- |
| `main` | `sharedgraph.yml`, un `README.md` generado y, con `init --ci`, la tarea programada |
| `graphs` | Un commit sin padre con todos los grafos, en `<project folder>/<branch folder>/`, y un `README.md` breve |

Un almacén creado con la 1.0 tiene, en lugar de `graphs`, una rama `graph/<name>` por cada grafo.
Funciona como antes hasta que lo [pases](move-to-one-branch.md).

La carpeta de un grafo contiene `graph.json.gz`, `meta.json` y, si existen, `report.md` y
`meta.json.sig`.

La **carpeta del proyecto** es la ruta del proyecto por debajo del propietario del almacén, con sus
grupos, y termina en el nombre que le da el almacén: `app`, o `team/api`. Un proyecto de otro
propietario o servidor usa `<host>/<owner>/.../<name>`. Cada parte va en minúsculas y es válida en
Windows.

La **carpeta de la rama** es `@` y el nombre de la rama, con cada byte fuera de
`A-Z a-z 0-9 . _ + -` escrito como `~` y dos dígitos hexadecimales: `@main`, `@release~2f1.0.0`.
Una rama con mayúsculas termina en `^`, seguido de una máscara hexadecimal cuando no todas sus
letras son mayúsculas: `@MOODLE_405_STABLE^`.

Consulta [Configuración](../reference/configuration.md) para `sharedgraph.yml` y
[Formato del grafo](../reference/graph-format.md) para los ficheros.

## Cómo se escribe { #how-it-is-written }

Sharedgraph mantiene un repositorio bare en `~/.sharedgraph/stores/` y escribe con comandos de
bajo nivel de Git. Nunca crea un árbol de trabajo. El push usa `--force-with-lease` con la
revisión que espera, así que no puede sustituir en silencio una publicación que no ha visto. En
la rama `graphs` sustituye una sola carpeta, y lo intenta otra vez cuando otra persona publicó
mientras tanto otro grafo.

## Cómo se lee { #how-it-is-read }

`pull` hace estas comprobaciones antes de usar el grafo:

| Fichero | Tamaño máximo |
| --- | --- |
| `meta.json` | 64 KiB |
| `graph.json.gz` | 50 MiB, y 256 MiB una vez expandido |
| `report.md` | 5 MiB |

- Solo los nombres de fichero conocidos, como ficheros normales. Sin enlaces simbólicos.
- El SHA-256 de cada fichero.
- El número de nodos y aristas que indica `meta.json`.
- Un almacén con carpetas puede tener 5000 proyectos y 20 000 grafos. Cuando el servidor no
  permite la clonación parcial, una descarga puede traer 1 GiB.
- Un almacén con una rama por grafo puede tener 2000, y una descarga puede traer 64 MB por cada
  rama que pide y 2 GB en total.

Escribe en un directorio temporal y lo renombra al final, así que nunca se usa un grafo a medio
descargar.

## Crea un almacén { #create-a-store }

Crea un repositorio vacío en tu servidor, sin README ni ningún commit. Después:

```console
sharedgraph init https://github.com/acme/graphs.git
sharedgraph add https://github.com/acme/app.git
```

```text
Created the store in https://github.com/acme/graphs.git
Using it for the projects of github.com/acme
Added app (branch main) in https://github.com/acme/graphs.git
```

Un repositorio que tenga otro contenido se rechaza:

```text
store.conflict: The repository is not empty and is not a graph store.
hint: The repository must be empty: create one without a README or any commit.
```

## Usa un almacén existente { #use-an-existing-store }

Ejecuta `init` con su URL. No cambia nada en el almacén y lo registra en este equipo para los
proyectos de su propietario:

```console
sharedgraph init https://github.com/acme/graphs.git
```

```text
Already a store: using it for the projects of github.com/acme
```

Una URL que no nombra propietario, como una ruta local, no se registra. Añádela tú a
[`config.yml`](../reference/configuration.md#config-yml).

Quien pueda leer el almacén puede leer los grafos que contiene. Dale las mismas reglas de acceso
que al código que describe.
