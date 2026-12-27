---
title: Repositorio de grafos
description: La estructura del repositorio de datos y cómo Sharedgraph escribe y lee en él.
---

# Repositorio de grafos { #store-repository }

El repositorio de datos, o almacén, es un repositorio Git normal que contiene los
grafos de varios proyectos.

## Estructura { #layout }

| Rama | Contenido |
| --- | --- |
| `main` | `sharedgraph.yml` y un `README.md` generado |
| `graph/<name>` | Un commit sin padre con `graph.json.gz`, `meta.json` y `report.md` |

Cada publicación sustituye la rama del proyecto por un commit nuevo sin padre.
Consulta [Configuración](../reference/configuration.md) para `sharedgraph.yml` y
[Formato del grafo](../reference/graph-format.md) para los ficheros.

## Cómo se escribe { #how-it-is-written }

Sharedgraph mantiene un repositorio sin árbol de trabajo en
`~/.sharedgraph/stores/` y escribe con comandos internos de Git. Nunca crea un
árbol de trabajo. El push usa `--force-with-lease` con la revisión que espera, así
que no puede sustituir en silencio una publicación que no ha visto.

## Cómo se lee { #how-it-is-read }

`pull` aplica estas comprobaciones antes de usar el grafo:

| Fichero | Tamaño máximo |
| --- | --- |
| `meta.json` | 64 KiB |
| `graph.json.gz` | 50 MiB, y 256 MiB descomprimido |
| `report.md` | 5 MiB |

- Solo estos nombres de fichero, como ficheros normales. Ningún enlace simbólico.
- El SHA-256 de cada fichero.
- El número de nodos y aristas que indica `meta.json`.

Escribe en un directorio temporal y lo renombra al final, así que nunca se usa un
grafo a medio descargar.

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

Un repositorio con otro contenido se rechaza:

```text
store.conflict: The repository is not empty and is not a graph store.
hint: The repository must be empty: create one without a README or any commit.
```

## Usa un almacén que ya existe { #use-an-existing-store }

Ejecuta `init` con su URL. No cambia nada en el almacén y lo registra en este equipo
para los proyectos de su propietario:

```console
sharedgraph init https://github.com/acme/graphs.git
```

```text
Already a store: using it for the projects of github.com/acme
```

Una URL que no nombra un propietario, como una ruta local, no se registra. Añádela tú
a [`config.yml`](../reference/configuration.md#files-on-each-computer).

Quien pueda leer el almacén puede leer sus grafos. Dale al almacén las mismas
reglas de acceso que al código que describe.
