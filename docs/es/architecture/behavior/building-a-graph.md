---
title: Construir un grafo
description: Cómo Sharedgraph 1.x convierte un commit en un paquete comprobado sin tocar el proyecto.
---

# Construir un grafo

<div class="site-diagram" role="region" aria-label="Diagrama UML de actividad desplazable de una construcción" tabindex="0" markdown>

![Una construcción exporta el commit a una carpeta, ejecuta allí el motor, comprime el grafo, escribe sus metadatos y comprueba el paquete](../../../assets/diagrams/building-a-graph.svg){ width="291" height="1155" }

</div>

[Abrir el código PlantUML](../../../assets/diagrams/sources/building-a-graph.puml)

## La exportación { #the-export }

El motor nunca ve el clon. Sharedgraph pide a Git un archivo del commit y lo extrae en
una carpeta propia.

- Los cambios sin confirmar quedan fuera.
- Los finales de línea son los mismos en todos los sistemas.
- Los filtros que configura el repositorio no se ejecutan, así que una construcción no
  inicia ningún programa del proyecto.
- Solo se escriben ficheros normales. Se saltan los enlaces y los nombres que saldrían
  de la carpeta.

En un clon parcial pueden faltar ficheros. La construcción se detiene entonces y dice
qué comando los trae. No los descarga por su cuenta.

## El motor { #the-engine }

El adaptador decide si admite la versión instalada antes de que empiece ningún trabajo.
El motor se inicia sin los tokens de una tarea, sin la clave de firma y sin los ajustes
de Git del entorno. La clave de un modelo solo se le pasa cuando la política de modelos
nombra ese modelo.

Cada construcción es completa. Consulta
[ADR-005](../decisions/adr-005-always-a-full-build.md).

## El paquete { #the-bundle }

| Paso | Por qué importa |
| --- | --- |
| Comprimir con ajustes fijos | El mismo grafo da los mismos bytes en todos los sistemas |
| Leer los nombres de paquete de los manifiestos | Los necesitan los [grupos](links-between-projects.md) |
| Dejar fuera un informe de más de 5 MiB | Se rechazaría al descargarlo |
| Escribir `meta.json` al final | Contiene el tamaño y la suma de comprobación de los demás ficheros |
| Comprobar el paquete como uno descargado | No se conserva un grafo que otros rechazarían |

## La carpeta de la ejecución { #the-run-folder }

Cada construcción tiene una carpeta con un nombre corto y aleatorio, para que las rutas
largas quepan en Windows. Una construcción que falla la elimina. Una que se interrumpió
a la fuerza la deja, y otra posterior la elimina pasado un día. Dos construcciones del
mismo proyecto se esperan.

## Evidencia { #evidence }

-
  [`src/sync/build.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/build.ts),
  [`src/sync/tar.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/tar.ts),
  [`src/sync/packages.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/packages.ts),
  [`src/engines/graphify.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/engines/graphify.ts)
-
  [`sync.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/sync.test.ts):
  "a build exports the commit and leaves the project as it was"
-
  [`sync.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/sync.test.ts):
  "the same graph gives the same checksum"
-
  [`content.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/content.test.ts):
  "a build never runs a filter of the repository"
-
  [`hardening.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/hardening.test.ts):
  "a build in a partial clone without the files says how to fetch them"
-
  [`hardening.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/hardening.test.ts):
  "engines do not get the tokens, the signing key or the Git settings of a job"
-
  [`work.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/work.test.ts):
  "the run folder does not grow with the key, and two builds never share one"
