---
title: Ejecución en CI
description: Cómo funciona la tarea programada de un almacén, qué tokens tiene y quién recibe cada uno.
---

# Ejecución en CI

`init --ci` escribe una tarea en el repositorio del almacén. La
[guía](../../guides/keep-graphs-up-to-date.md#run-it-as-a-scheduled-job) dice cómo
configurarla. Esta página dice cómo está hecha.

<div class="site-diagram" role="region" aria-label="Diagrama UML de componentes desplazable de la tarea programada" tabindex="0" markdown>

![Una programación inicia una tarea que instala versiones fijas, prepara las credenciales y ejecuta sync, que lee proyectos y sube grafos](../../../assets/diagrams/scheduled-job.svg){ width="825" height="585" }

</div>

[Abrir el código PlantUML](../../../assets/diagrams/sources/scheduled-job.puml)

## La tarea { #the-job }

| Propiedad | GitHub y Gitea | GitLab |
| --- | --- | --- |
| Empieza | Cada seis horas, o a mano | Desde una programación que creas tú, o a mano |
| A la vez | Una ejecución. Una nueva espera | Una ejecución. Una nueva espera |
| Límite de tiempo | Dos horas | Dos horas |
| Copia de trabajo del almacén | Ninguna | Ninguna |

Ejecuta un solo comando, `sync`. Cuando no se movió ninguna rama, no se construye nada.

## Versiones fijas { #fixed-versions }

La tarea instala la versión de Sharedgraph que la escribió, y las versiones de los
motores que esa versión conoce. Las acciones se nombran por su commit, y el archivo de
`codebase-memory-mcp` se comprueba por su SHA-256. Actualizar es un acto deliberado:
ejecuta otra vez `init --ci` con una versión más nueva. La primera línea del fichero
dice que se puede sustituir. Un fichero sin esa línea no se toca.

## Quién recibe cada token { #who-gets-each-token }

| Secreto | Se da a | No se da a |
| --- | --- | --- |
| Token del almacén | Git, para el repositorio del almacén | Otro repositorio, otro servidor, el motor |
| Token de lectura | Git, para otros repositorios del servidor del almacén | Otros servidores, el motor |
| Clave de firma | `ssh-keygen`, desde un fichero temporal | El motor. El fichero se elimina al final |

Lo decide un pequeño asistente de credenciales de Git, por la ruta por la que pregunta
Git. Los tokens se leen del entorno cuando Git pregunta, y no se escriben en un fichero
ni en un argumento.

Un proceso del mismo usuario todavía puede leer el entorno del shell o el fichero de la
clave mientras se ejecuta la tarea. Consulta
[LIM-08](../verification/risks-and-limits.md#limits).

## Lo que no hace { #what-it-does-not-do }

- No pasa `--yes`, así que no se construye un proyecto cuyo modelo está fuera del
  equipo.
- Lee proyectos de otros servidores solo cuando son públicos.
- No verifica el almacén. Lo hace `sharedgraph verify --all` en una tarea tuya.

## Evidencia { #evidence }

-
  [`src/ci/jobs.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/ci/jobs.ts),
  [`src/cli/commands/init.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/cli/commands/init.ts),
  [`src/sync/store.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/store.ts)
-
  [`ci.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/cli/ci.test.ts):
  "init --ci writes the scheduled job of each platform in the store"
-
  [`ci.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/cli/ci.test.ts):
  "each token is only given to its repository on the server of the store"
-
  [`ci.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/cli/ci.test.ts):
  "a dry run writes nothing and a file that is not ours is left alone"
-
  [`ci.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/cli/ci.test.ts):
  "the job writes the signing key to a file only when it is given one"
-
  [`hardening.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/hardening.test.ts):
  "the jobs unset the secrets once they are used"
