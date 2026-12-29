---
title: Especificación complementaria
description: Las reglas y requisitos de calidad que se cumplen en todos los casos de uso de Sharedgraph 1.x, cada uno con un identificador y su evidencia.
---

# Especificación complementaria

Las [especificaciones de casos de uso](use-cases/index.md) dicen qué ocurre en cada
conversación. Esta página reúne lo que tiene que cumplirse en todas.

## Cómo leerla { #how-to-read-it }

- Cada enunciado se puede comprobar: una prueba, un fichero o un workflow puede
  demostrar que es falso.
- La evidencia cita el título de una prueba y enlaza su fichero.
- Cuando las pruebas muestran solo una parte, la matriz dice "Parcial".

La [matriz de trazabilidad](../verification/traceability-matrix.md) relaciona los mismos
identificadores con los ficheros del código y los casos de uso.

## Reglas de negocio { #business-rules }

| ID | Requisito | Evidencia |
| --- | --- | --- |
| BR-01 | Todas las formas de la dirección de un proyecto dan la misma identidad. | [`project.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/core/project.test.ts): "every form of a remote gives the same identity" |
| BR-02 | Un grafo es de un commit, y lo que no está confirmado no está en él. | [`sync.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/sync.test.ts): "a build exports the commit and leaves the project as it was" |
| BR-03 | Un grafo de un commit más nuevo no se sustituye salvo que el usuario lo fuerce, o que su rama retrocediera. | [`sync.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/sync.test.ts): "two publishers at once leave the newer graph"; [`store.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/store.test.ts): "a branch that moved back is published again" |
| BR-04 | Una respuesta dice de qué commit es su grafo y cuánto retraso lleva. | [`calls.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/query/calls.test.ts): "files changed since the graph are read from the text and the answer says how far behind" |
| BR-05 | Una llamada que no se puede asignar a una sola definición se lista como sin resolver. | [`calls.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/query/calls.test.ts): "calls of one name with several definitions are assigned by import and by file" |
| BR-06 | El almacén de un proyecto viene de `config.yml`, o es el repositorio `graphs` de su propietario. | [`git-store.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/storage/git-store.test.ts): "the store of a project comes from config.yml or the graphs repository" |
| BR-07 | Un grafo construido aquí se conserva hasta que el almacén tiene uno que no incluye. | [`work.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/work.test.ts): "a local build stays until the store has a graph that it does not include" |
| BR-08 | `sync` construye solo lo que se movió, salvo que se dé `--full`. | [`store.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/store.test.ts): "sync publishes what moved and nothing else"; [`store.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/store.test.ts): "--full publishes again what did not move" |
| BR-09 | Un grafo se quita porque su rama ya no está solo cuando la lista de ramas se leyó entera, y nunca el de la rama listada. | [`branches.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/branches.test.ts): "unprotecting removes a graph, but not when the host cannot be read"; [`branches.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/branches.test.ts): "the main branch is never removed, and its absence is told" |
| BR-10 | Una pregunta sobre una rama sin grafo usa la publicada más cercana y lo dice. | [`select.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/select.test.ts): "a query uses the graph of the branch, or of the one it comes from" |

## Protección de los datos { #safety }

| ID | Requisito | Evidencia |
| --- | --- | --- |
| SAF-01 | No se escribe nada en un proyecto. | [`workflow.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/cli/workflow.test.ts): "a project goes from a new store to a fetched graph without being touched" |
| SAF-02 | Un push nunca oculta un grafo que quien publica no leyó. | [`sync.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/sync.test.ts): "a publication over an unexpected revision is a conflict" |
| SAF-03 | Un cambio de `sharedgraph.yml` no sobrescribe otro que alguien hizo mientras tanto. | [`git-store.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/storage/git-store.test.ts): "configuration changes are commits, and a stale one is refused" |
| SAF-04 | Un grafo que no pasa una comprobación deja la copia del equipo como estaba. | [`sync.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/sync.test.ts): "a broken graph leaves the local copy as it was" |
| SAF-05 | `uninstall` quita solo lo que añadió `setup`. | [`mcp-config.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/agents/mcp-config.test.ts): "setup adds one entry and uninstall gives back the same file"; [`agents.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/agents.test.ts): "uninstall removes only what setup installed" |
| SAF-06 | `remove` no elimina un grafo que se movió desde que se leyó. | [`remove.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/cli/remove.test.ts): "a graph that moved is not deleted" |
| SAF-07 | Los procesos que trabajan sobre la misma copia se turnan. | [`locks.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/core/locks.test.ts): "tasks of one lock never overlap"; [`locks.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/core/locks.test.ts): "the lock of a dead process and an abandoned file are taken over" |

## Seguridad { #security }

| ID | Requisito | Evidencia |
| --- | --- | --- |
| SEC-01 | No se publica un grafo con una clave privada o un token conocido. | [`secrets.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/secrets.test.ts): "known keys and tokens are found by kind and cannot be allowed" |
| SEC-02 | Ningún mensaje y ninguna huella contiene el valor de un secreto. | [`secrets.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/secrets.test.ts): "a fingerprint holds nothing of the value and names the place" |
| SEC-03 | Leer un proyecto no ejecuta ningún programa que configure y no descarga nada. | [`hardening.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/hardening.test.ts): "reading a project leaves its index alone and runs no hook"; [`hardening.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/hardening.test.ts): "a partial clone answers without fetching anything" |
| SEC-04 | Nunca se inicia un programa de la carpeta de un proyecto. | [`programs.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/programs.test.ts): "a program in the project folder is never started in place of git or graphify" |
| SEC-05 | Con `require` solo se usa un grafo con una firma comprobada de un firmante de confianza, salvo que se construyera aquí. | [`signatures.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/signatures.test.ts): "require keeps out unsigned and untrusted graphs, warn says so"; [`hardening.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/hardening.test.ts): "under require, a copy that was not verified is not used" |
| SEC-06 | Un almacén no puede relajar la política de firmas de quien lee. | [`signatures.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/signatures.test.ts): "the strictest of the policies of the user and of the store applies" |
| SEC-07 | No se envía nada a un modelo fuera del equipo sin acuerdo. | [`workflow.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/cli/workflow.test.ts): "a model is not used without agreement"; [`security.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/cli/security.test.ts): "sync lists what a model would receive and sends nothing without --yes" |
| SEC-08 | Un token de la tarea programada se da solo para su repositorio, en el servidor del almacén. | [`ci.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/cli/ci.test.ts): "each token is only given to its repository on the server of the store" |
| SEC-09 | Lo que envía un almacén tiene límites, y lo que los supera no se conserva. | [`hardening.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/hardening.test.ts): "a store that sends too much is refused and nothing of it is kept"; [`git-store.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/storage/git-store.test.ts): "a graph that expands beyond the limit is refused" |
| SEC-10 | El texto de un grafo no puede pasar por salida ni cambiar la terminal. | [`hardening.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/hardening.test.ts): "text of another graph cannot pass for the answer"; [`text.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/core/text.test.ts): "escape sequences and control characters are removed" |
| SEC-11 | La carpeta de Sharedgraph es privada de su usuario. | [`private.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/private.test.ts): "the home folder and what it holds are private to their user" |
| SEC-12 | Las credenciales de una dirección no se guardan ni se imprimen. | [`project.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/core/project.test.ts): "credentials never reach the identity or the message"; [`text.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/core/text.test.ts): "credentials and queries leave every URL" |

## Facilidad de uso { #usability }

| ID | Requisito | Evidencia |
| --- | --- | --- |
| USA-01 | A un proyecto sin grafo se le dice un siguiente paso. | [`usability.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/cli/usability.test.ts): "status with no graph names the one next step" |
| USA-02 | Una respuesta larga se recorta, y dice cuántas entradas quedaron fuera. | [`calls.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/query/calls.test.ts): "the text answer has one line for each result and says how many were left out" |
| USA-03 | Con `--json`, un fallo es también una respuesta, con un código estable. | [`contract.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/contract/contract.test.ts): "a failure with --json is also an answer on standard output" |
| USA-04 | Un uso incorrecto termina con `2` y dice qué hacer. | [`main.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/cli/main.test.ts): "wrong usage exits 2 with a code and a hint" |
| USA-05 | Editar un almacén desde la línea de comandos conserva los comentarios de su fichero. | [`groups.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/core/groups.test.ts): "an edited document keeps its comments, order and empty maps grow as blocks" |

## Fiabilidad { #reliability }

| ID | Requisito | Evidencia |
| --- | --- | --- |
| REL-01 | El hook de sesión termina siempre con `0`. | [`main.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/cli/main.test.ts): "the hook exits 0 and prints nothing when something is wrong" |
| REL-02 | Un proyecto que falla no detiene a los demás en `sync`, `pull --under` y `verify --all`. | [`store.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/store.test.ts): "one project that fails does not stop the others"; [`hardening.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/hardening.test.ts): "one hostile branch does not stop the check of the others" |
| REL-03 | Una actualización en segundo plano que falla no se intenta otra vez durante una hora, y después durante un día. | [`backoff.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/core/backoff.test.ts): "a failed refresh waits an hour, then a day, and a success ends the wait" |
| REL-04 | Un mensaje que no es válido no termina el servidor MCP. | [`server.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/mcp/server.test.ts): "malformed input gets an error and the server goes on" |
| REL-05 | Un comando que contacta con un servidor termina en un tiempo limitado. | [`exec.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/core/exec.test.ts): "limits and missing programs reject"; los límites de cada comando están en [`src/storage/remote.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/storage/remote.ts) |
| REL-06 | Lo que dejó una ejecución interrumpida a la fuerza se elimina pasado un día. | [`work.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/work.test.ts): "old runs are removed, but not the last build of another project"; [`store.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/store.test.ts): "copies a killed run left are removed after a day" |

## Mantenibilidad { #supportability }

| ID | Requisito | Evidencia |
| --- | --- | --- |
| SUP-01 | Un comando devuelve su resultado y no imprime. | [`source-policy.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/core/source-policy.test.ts): "comments, printing in commands and private references are refused" |
| SUP-02 | Todos los motores pasan la misma batería de pruebas. | [`test/engines/contract.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/engines/contract.ts) y [`test/engines/contract.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/engines/contract.test.ts) |
| SUP-03 | La cobertura no baja de un mínimo registrado. | [`scripts/coverage-floor.json`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/scripts/coverage-floor.json) y [`.github/workflows/ci.yml`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/.github/workflows/ci.yml) |
| SUP-04 | Los recuentos de uso se quedan en el equipo y no contienen ninguna pregunta. | [`stats.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/core/stats.test.ts): "questions are counted by command and project, without what was asked" |

## Compatibilidad { #compatibility }

| ID | Requisito | Evidencia |
| --- | --- | --- |
| COM-01 | El contrato público no cambia sin una revisión. | [`contract.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/contract/contract.test.ts): "the public contract is the reviewed one" |
| COM-02 | Lo que escribieron versiones anteriores sigue funcionando. | [`migration.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/migration/migration.test.ts): "there are fixtures of every version before 1.0" |
| COM-03 | Un grafo de un formato más nuevo se rechaza y no se sustituye. | [`sync.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/sync.test.ts): "a corrupt graph is replaced and a newer format is kept" |
| COM-04 | Se rechaza un Git anterior a 2.38, y se dice cuál es. | [`git-version.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/core/git-version.test.ts): "a Git older than 2.38 is named by doctor and by the commands that need it" |
| COM-05 | El mismo grafo da los mismos bytes en todos los sistemas. | [`git-store.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/storage/git-store.test.ts): "the graph is compressed to the same bytes everywhere" |
