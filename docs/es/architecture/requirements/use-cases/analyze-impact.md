---
title: "UC-09 analyzeImpact()"
description: Especificación del caso de uso que muestra a quién afecta cambiar una función o un tipo, también en otros proyectos.
---

# UC-09 `analyzeImpact()`

Lo que promete `sharedgraph impact`, turno a turno.

## Información del caso de uso { #use-case-information }

| Atributo | Valor |
| --- | --- |
| Identificador | UC-09 |
| Nombre | `analyzeImpact()` |
| Actor principal | Desarrollador |
| Objetivo | Saber qué mirar antes de un cambio |
| Precondición | Como en [UC-08](query-code.md), y un grupo en el almacén para `--group` |
| Poscondición de éxito | Quién llama, por distancia, las pruebas aparte y lo que dice el grupo |
| Poscondición de fallo | Ninguna respuesta, y un código que dice por qué |
| Comando | `sharedgraph impact` |

## Diagrama de especificación { #specification-diagram }

<div class="site-diagram" role="region" aria-label="Diagrama UML de especificación desplazable de analyzeImpact" tabindex="0" markdown>

![Diagrama de estados UML que especifica la conversación de analyzeImpact](../../../../assets/diagrams/uc-analyze-impact.svg){ width="792" height="752" }

</div>

[Abrir el código PlantUML](../../../../assets/diagrams/sources/uc-analyze-impact.puml)

## Conversación detallada { #detailed-conversation }

| Turno | Parte | Intercambio |
| --- | --- | --- |
| 1 | Desarrollador | Nombra una función o un tipo y, si quiere, un grupo |
| 2 | Sharedgraph | Sigue a quienes llaman, cinco pasos salvo que `--depth` diga otra cosa |
| 3 | Sharedgraph | Abre el grafo de cada uno de los demás proyectos del grupo |
| 4 | Sharedgraph | Lista los enlaces probados, los nombres que solo coinciden y los ficheros que importan un paquete |

## Lo que no dice una respuesta { #what-an-answer-does-not-say }

Una respuesta sin enlaces no significa que nada se vea afectado. Los grafos contienen
poco sobre otros proyectos, y
[grupos e impacto](../../../guides/groups-and-impact.md#what-an-answer-with-groups-can-say)
dice cuánto en cada lenguaje.

## Estados internos { #internal-states }

| Estado | Descripción | Responsabilidad |
| --- | --- | --- |
| `Walking` | Se sigue a quienes llaman | Separar las pruebas y contar lo que queda fuera |
| `Gathering` | Se abren los demás grafos | Aplicar la misma política de firmas, y nombrar cada uno que falta o se rechaza |
| `Linking` | Se comparan los usos | Seguir solo los probados |

## Conexión con el contexto del operador { #connection-with-the-operator-context }

- `GRAPH_HELD` → `analyzeImpact()` → `ANSWER_GIVEN`

| Salida | Significado |
| --- | --- |
| `0` | Una respuesta, también cuando no se pudo leer un proyecto del grupo |
| `1`, `3` | Como en UC-08 |
| `2` | El almacén no tiene ese grupo, o una opción incorrecta |

## Vocabulario { #vocabulary }

**Desarrollador** pregunta, juzga.
**Sharedgraph** sigue, reúne, prueba, lista.

## Referencias { #references }

- [Enlaces entre proyectos](../../behavior/links-between-projects.md)
- [ADR-015](../../decisions/adr-015-only-proven-links-are-followed.md)
- Código:
  [`src/query/impact.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/query/impact.ts),
  [`src/query/links.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/query/links.ts)
