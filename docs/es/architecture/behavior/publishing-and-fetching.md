---
title: Publicar y descargar
description: Cómo se disponen los grafos en un almacén, qué ocurre cuando dos personas publican a la vez y qué se comprueba a la entrada.
---

# Publicar y descargar

## Estructura { #layout }

| Rama | Contiene | Cambia con |
| --- | --- | --- |
| `main` | `sharedgraph.yml`, un README generado y, si se pidió, la tarea | Un commit nuevo encima. Nunca se fuerza |
| `graphs` | Un commit sin padre, con una carpeta por proyecto y rama | La sustitución del commit, una carpeta cada vez |

Un almacén sin `layout` tiene, en lugar de `graphs`, una rama `graph/<name>` por cada grafo, que
se sustituye entera.

Sharedgraph escribe con un repositorio bare en su carpeta. Nunca crea un árbol de
trabajo del almacén. La guía del
[repositorio de grafos](../../guides/store-repository.md) describe los ficheros.

## Si se publica o no { #whether-to-publish }

<div class="site-diagram" role="region" aria-label="Diagrama UML de actividad desplazable de la publicación" tabindex="0" markdown>

![Escanear, firmar y leer el almacén; detenerse ante un formato más nuevo, el mismo commit o uno más nuevo, y si no, hacer push con un lease](../../../assets/diagrams/publish-decision.svg){ width="906" height="793" }

</div>

[Abrir el código PlantUML](../../../assets/diagrams/sources/publish-decision.puml)

Un grafo del almacén es más nuevo cuando su commit desciende del commit del paquete.
Cuando el clon no lo puede saber, porque no tiene ese commit, gana la fecha de commit
posterior.

| El almacén contiene | Qué ocurre |
| --- | --- |
| Nada | Se publica |
| Un grafo de un commit más viejo o sin relación | Se sustituye |
| Un grafo del mismo commit | Se deja, salvo que el almacén exija firmas y ese grafo no tenga |
| Un grafo de un commit más nuevo | Se deja, y la salida lo dice. `--force` lo sustituye |
| Un grafo dañado, o de una dirección antigua | Se sustituye, con un aviso |
| Un grafo de un formato más nuevo | Se deja, y el comando falla. `--force` no cambia eso |

## Dos publicadores a la vez { #two-publishers-at-once }

<div class="site-diagram" role="region" aria-label="Diagrama UML de secuencia desplazable de dos publicadores" tabindex="0" markdown>

![Dos equipos leen la misma revisión; se rechaza el push del commit más viejo y, tras leer otra vez, este deja el grafo más nuevo](../../../assets/diagrams/publish-race.svg){ width="528" height="422" }

</div>

[Abrir el código PlantUML](../../../assets/diagrams/sources/publish-race.puml)

El push nombra la revisión que se leyó. Git lo rechaza cuando la rama se ha movido, y
Sharedgraph vuelve a leer y a comparar. En la rama `graphs`, un push rechazado porque se publicó
otro grafo se intenta otra vez, esperando cada vez más, mientras la carpeta de este grafo esté
como se esperaba. Un grafo que no deja de cambiar falla con `store.conflict`. Un push que el
servidor no pudo aceptar se intenta de nuevo del mismo modo.

## El README de un almacén { #the-readme-of-a-store }

En un almacén sin `layout`, cuando se publica un grafo se actualiza en `main` la tabla del README,
una vez por cada ejecución de `sync`. En un almacén con carpetas el README lista los proyectos y
solo cambia con `sharedgraph.yml`. El resto de este apartado trata del primer caso. Ese push no se
fuerza. Cuando alguien fue más rápido, se repite encima del commit nuevo, como mucho
cinco veces. Un fallo es un aviso, porque el grafo ya está allí.

## Qué se comprueba a la entrada { #what-is-checked-on-the-way-in }

<div class="site-diagram" role="region" aria-label="Diagrama UML de actividad desplazable de las comprobaciones de un grafo descargado" tabindex="0" markdown>

![Se descarga la rama con límites; se comprueban nombres, firma, tamaños, sumas y recuentos antes de poner la carpeta en su sitio](../../../assets/diagrams/fetch-checks.svg){ width="296" height="1088" }

</div>

[Abrir el código PlantUML](../../../assets/diagrams/sources/fetch-checks.puml)

El orden importa. La firma se comprueba cuando solo se ha leído `meta.json`, así que
nunca se expande un grafo de alguien en quien no se confía. Un grafo que no pasa una
comprobación no se pone en su sitio, y sigue respondiendo la copia que había.

Una transferencia que supera los
[límites de tamaño](../../guides/store-repository.md#how-it-is-read) se detiene, y no se
conserva nada de ella.

## Evidencia { #evidence }

-
  [`src/sync/publish.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/publish.ts),
  [`src/storage/git-store.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/storage/git-store.ts),
  [`src/storage/remote.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/storage/remote.ts),
  [`src/storage/bundle.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/storage/bundle.ts)
-
  [`sync.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/sync.test.ts):
  "two publishers at once leave the newer graph"
-
  [`sync.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/sync.test.ts):
  "a commit unknown here is compared by its date"
-
  [`sync.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/sync.test.ts):
  "a corrupt graph is replaced and a newer format is kept"
-
  [`sync.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/sync.test.ts):
  "a README that cannot be updated is a warning"
-
  [`sync.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/sync.test.ts):
  "a broken graph leaves the local copy as it was"
-
  [`git-store.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/storage/git-store.test.ts):
  "symbolic links, executables and other names are refused"
-
  [`hardening.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/hardening.test.ts):
  "the signature is checked before anything of a graph is expanded"
-
  [`hardening.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/hardening.test.ts):
  "a store that sends too much is refused and nothing of it is kept"
