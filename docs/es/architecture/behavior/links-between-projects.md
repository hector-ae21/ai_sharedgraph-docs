---
title: Enlaces entre proyectos
description: Qué puede probar el grafo de otro proyecto sobre un cambio en Sharedgraph 1.x, y qué solo se lista.
---

# Enlaces entre proyectos

`impact --group` lee los grafos de los demás proyectos de un grupo. Cada grafo se
construyó por separado, así que contiene poco sobre los otros. La respuesta separa lo
que está probado de lo que solo es probable.

<div class="site-diagram" role="region" aria-label="Diagrama UML de componentes desplazable de los enlaces de un grupo" tabindex="0" markdown>

![Un uso con el nombre completo está probado y se sigue; uno que solo comparte el nombre y una importación de un paquete solo se listan](../../../assets/diagrams/group-links.svg){ width="924" height="292" }

</div>

[Abrir el código PlantUML](../../../assets/diagrams/sources/group-links.puml)

## Tres listas { #three-lists }

| Lista | Cuándo está en ella un uso | Se sigue |
| --- | --- | --- |
| Probados | El otro grafo escribe el nombre completo, y lleva al fichero por el que se preguntó | Sí, por quienes lo llaman allí, hasta la profundidad |
| Solo el nombre | Algo usa allí el mismo nombre, y el grafo no dice de dónde es | No |
| Importaciones | Un fichero de allí importa un paquete que declara este proyecto | No |

Lo que cuenta como nombre completo depende del lenguaje: una clase bajo un prefijo PSR-4
en PHP, la ruta de una clase en Java, una ruta de `use` en Rust. La
[guía](../../guides/groups-and-impact.md) dice qué puede mostrar cada lenguaje.

## Nombres de paquetes { #package-names }

Los nombres que declara un proyecto se leen cuando se construye su grafo, y viajan en
`meta.json`. Un grafo sin ellos prueba menos. No se toman los nombres de las
dependencias ni de los proyectos de prueba.

## Un grupo que no está completo { #a-group-that-is-not-complete }

Cada grafo se abre con las mismas reglas que el del proyecto: la copia de este equipo, o
una descarga, con la misma política de firmas. Un proyecto sin grafo, o con uno que se
rechaza, se nombra con su código. La respuesta sigue con el resto.

## Evidencia { #evidence }

-
  [`src/query/links.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/query/links.ts),
  [`src/query/impact.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/query/impact.ts),
  [`src/sync/packages.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/packages.ts),
  [`src/cli/commands/query.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/cli/commands/query.ts)
-
  [`impact.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/query/impact.test.ts):
  "a PHP class imported under a prefix of the project is proven and followed"
-
  [`impact.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/query/impact.test.ts):
  "a Java class and a Rust use path are proven, through callers too"
-
  [`impact.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/query/impact.test.ts):
  "the same name alone stays apart, is not followed, and package imports are said"
-
  [`impact.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/cli/impact.test.ts):
  "impact reads the other projects of a group and goes on without the missing"
-
  [`impact.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/cli/impact.test.ts):
  "a graph the signature policy refuses is named and not used"
