---
title: "UC-06 syncStore()"
description: Especificación del caso de uso que publica el grafo de cada proyecto listado y rama elegida que se haya movido.
---

# UC-06 `syncStore()`

Lo que promete `sharedgraph sync`, turno a turno.

## Información del caso de uso { #use-case-information }

| Atributo | Valor |
| --- | --- |
| Identificador | UC-06 |
| Nombre | `syncStore()` |
| Actor principal | Tarea programada |
| Objetivo | Que cada grafo de un almacén sea el de la punta de su rama, y cada rama elegida tenga el suyo |
| Precondición | El motor está instalado, y Git puede leer los proyectos y escribir en el almacén |
| Poscondición de éxito | Cada proyecto elegido está en la punta de su rama |
| Poscondición de fallo | Los proyectos que fallaron conservan el grafo que tenían |
| Comando | `sharedgraph sync` |

## Diagrama de especificación { #specification-diagram }

<div class="site-diagram" role="region" aria-label="Diagrama UML de especificación desplazable de syncStore" tabindex="0" markdown>

![Diagrama de estados UML que especifica la conversación de syncStore](../../../../assets/diagrams/uc-sync-store.svg){ width="701" height="994" }

</div>

[Abrir el código PlantUML](../../../../assets/diagrams/sources/uc-sync-store.puml)

## Conversación detallada { #detailed-conversation }

| Turno | Parte | Intercambio |
| --- | --- | --- |
| 1 | Tarea programada | Nombra el almacén y, si quiere, algunos proyectos |
| 2 | Sharedgraph | Lee la lista y los grafos publicados |
| 3 | Sharedgraph | Pregunta a cada proyecto por el commit de sus ramas elegidas, y deja las que no se han movido |
| 4 | Sharedgraph | Hace en su carpeta una copia superficial de un proyecto que se ha movido |
| 5 | Motor | Construye el grafo desde la exportación de ese commit |
| 6 | Sharedgraph | Lo escanea, lo firma y lo publica, y lista qué ha pasado con cada proyecto |

## Qué cuenta como movido { #what-counts-as-moved }

- La rama está en otro commit. También cuenta una rama que retrocedió.
- Cambió la dirección del proyecto.
- El almacén exige firmas, y el grafo publicado no tiene ninguna.

Una versión nueva del motor, un modelo o una exclusión no cuentan. `--full` publica de
nuevo todos los proyectos elegidos.

## Ramas que ya no están { #branches-that-are-gone }

En un almacén con carpetas, el grafo de una rama que ya no existe o que ha dejado de estar elegida
se quita, solo cuando la lista de ramas se leyó entera. Con `--keep-removed` no se quita nada, y
la rama listada nunca se quita.

## Ramas sin nada que analizar { #branches-with-nothing-to-analyze }

Una rama elegida cuyos ficheros no dan al motor nada que analizar aparece como `empty`, y se quita
el grafo que tuviera, en las mismas condiciones. En la rama listada es un fallo.

## Un fallo no detiene a los demás { #one-failure-does-not-stop-the-others }

Se construyen dos proyectos a la vez salvo que `--max` diga otra cosa. Un proyecto que
falla se lista con su código, el resto sigue y el comando termina con `1`.

## Estados internos { #internal-states }

| Estado | Descripción | Responsabilidad |
| --- | --- | --- |
| `Reading` | Se lee la lista | Rechazar un proyecto que el almacén no lista |
| `Comparing` | Se conocen las puntas | No construir nada que no se haya movido |
| `Copying` | Se copia el proyecto | Tener la copia aparte de todos los clones del usuario |
| `Building` | Se ejecuta el motor | Como en UC-04, y no preguntar nunca |
| `Publishing` | Se envía el grafo | Sustituir el grafo que se leyó, y comparar cualquier otro |

## Conexión con el contexto del operador { #connection-with-the-operator-context }

- `PROJECT_LISTED` → `syncStore()` → `GRAPH_PUBLISHED`

| Salida | Significado |
| --- | --- |
| `0` | Cada proyecto elegido está al día, o tiene un grafo más nuevo de otra persona; una rama que no sea la listada puede estar `empty` |
| `1` | Falló al menos un proyecto, o no se pudo leer el almacén |
| `2` | Una opción incorrecta |

Un proyecto cuyo modelo es `gemini` o `claude` falla con `model.denied` salvo que se
diera `--yes`.

## Vocabulario { #vocabulary }

**Tarea programada** inicia.
**Sharedgraph** compara, copia, construye, publica, lista.

## Referencias { #references }

- [Mantener los grafos al día](../../../guides/keep-graphs-up-to-date.md)
- [Ejecución en CI](../../delivery/running-in-ci.md)
- Código:
  [`src/cli/commands/sync.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/cli/commands/sync.ts),
  [`src/sync/store.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/store.ts)
