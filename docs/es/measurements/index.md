---
title: Mediciones
description: Qué gasta un agente de IA y cuántas veces acierta sin grafo, con graphify y con Sharedgraph.
---

# Mediciones { #measurements }

## Qué se midió { #what-was-measured }

<!-- measurements:scope:start -->

Se hicieron 54 preguntas a Claude Code sobre el código de 9 proyectos
públicos, sin grafo, con el grafo usado directamente con graphify y con Sharedgraph, en
1080 sesiones en total. Cada respuesta se comparó con los nombres o ficheros esperados, y se
anotaron los tokens, el coste y las llamadas a herramientas de cada sesión.

<!-- measurements:scope:end -->

## Con Sharedgraph y sin grafo { #with-sharedgraph-and-without-a-graph }

<!-- measurements:comparison:start -->

Sharedgraph comparado con no usar grafo. Un número negativo significa que Sharedgraph gastó
menos, o que acertó menos preguntas. Entre paréntesis, el intervalo del 95 % sobre las preguntas.

| Preguntas y modelo | Tokens | Coste por pregunta (USD) | Llamadas | Totalmente correctas (puntos) |
| --- | --- | --- | --- | --- |
| Proyectos pequeños, Haiku | -17 % (de -28 % a -4 %) | -0,0003 (de -0,0006 a -0,0000) | -0,3 (de -0,9 a +0,2) | +2 (de -1 a +4) |
| Proyectos grandes, Haiku | -32 % (de -42 % a -19 %) | -0,0008 (de -0,0012 a -0,0004) | -2,0 (de -3,1 a -1,0) | 0 (de -7 a +7) |
| Proyectos grandes, Sonnet | -38 % (de -48 % a -24 %) | -0,0096 (de -0,0137 a -0,0055) | -1,5 (de -2,2 a -0,9) | +1 (de -2 a +4) |

**No se observa ninguna diferencia en las respuestas correctas:** todos los intervalos de la
última columna incluyen el cero.

<!-- measurements:comparison:end -->

## Gráficos { #charts }

<!-- measurements:charts:start -->

![Tokens medios por pregunta según el tipo, proyectos grandes, Haiku](../assets/measurements/es/tokens-haiku-light.svg#only-light){ .site-chart width="720" height="262" }
![Tokens medios por pregunta según el tipo, proyectos grandes, Haiku](../assets/measurements/es/tokens-haiku-dark.svg#only-dark){ .site-chart width="720" height="262" }
![Tokens medios por pregunta según el tipo, proyectos grandes, Haiku](../assets/measurements/es/narrow-tokens-haiku-light.svg#only-light){ .site-chart-narrow width="360" height="280" }
![Tokens medios por pregunta según el tipo, proyectos grandes, Haiku](../assets/measurements/es/narrow-tokens-haiku-dark.svg#only-dark){ .site-chart-narrow width="360" height="280" }

![Tokens medios por pregunta según el tipo, proyectos grandes, Sonnet](../assets/measurements/es/tokens-sonnet-light.svg#only-light){ .site-chart width="720" height="262" }
![Tokens medios por pregunta según el tipo, proyectos grandes, Sonnet](../assets/measurements/es/tokens-sonnet-dark.svg#only-dark){ .site-chart width="720" height="262" }
![Tokens medios por pregunta según el tipo, proyectos grandes, Sonnet](../assets/measurements/es/narrow-tokens-sonnet-light.svg#only-light){ .site-chart-narrow width="360" height="280" }
![Tokens medios por pregunta según el tipo, proyectos grandes, Sonnet](../assets/measurements/es/narrow-tokens-sonnet-dark.svg#only-dark){ .site-chart-narrow width="360" height="280" }

![Respuestas totalmente correctas por proyecto, Haiku](../assets/measurements/es/correct-haiku-light.svg#only-light){ .site-chart width="720" height="422" }
![Respuestas totalmente correctas por proyecto, Haiku](../assets/measurements/es/correct-haiku-dark.svg#only-dark){ .site-chart width="720" height="422" }
![Respuestas totalmente correctas por proyecto, Haiku](../assets/measurements/es/narrow-correct-haiku-light.svg#only-light){ .site-chart-narrow width="360" height="440" }
![Respuestas totalmente correctas por proyecto, Haiku](../assets/measurements/es/narrow-correct-haiku-dark.svg#only-dark){ .site-chart-narrow width="360" height="440" }

![Respuestas totalmente correctas por proyecto, Sonnet](../assets/measurements/es/correct-sonnet-light.svg#only-light){ .site-chart width="720" height="182" }
![Respuestas totalmente correctas por proyecto, Sonnet](../assets/measurements/es/correct-sonnet-dark.svg#only-dark){ .site-chart width="720" height="182" }
![Respuestas totalmente correctas por proyecto, Sonnet](../assets/measurements/es/narrow-correct-sonnet-light.svg#only-light){ .site-chart-narrow width="360" height="200" }
![Respuestas totalmente correctas por proyecto, Sonnet](../assets/measurements/es/narrow-correct-sonnet-dark.svg#only-dark){ .site-chart-narrow width="360" height="200" }

<!-- measurements:charts:end -->

## Dónde no ayuda { #where-it-does-not-help }

<!-- measurements:weak:start -->

- **Encontrar un fichero, o preguntar por algo que no existe.** Cambio en los tokens medios: +2 % (Proyectos pequeños, Haiku), 0 % (Proyectos grandes, Haiku), -1 % (Proyectos grandes, Sonnet).
- **Los proyectos pequeños ganan menos.** Los tokens totales cambian -17 % con Haiku en los pequeños y -32 % con Haiku y -38 % con Sonnet en los grandes.
- **Respuestas totalmente correctas:** express con Haiku tuvo 27/30 con Sharedgraph y 28/30 sin grafo.
- **Respuestas totalmente correctas:** hugo con Haiku tuvo 26/30 con Sharedgraph y 29/30 sin grafo.
- **Hugo con Haiku**, respuestas leídas a mano. `hugo-01` omitió la misma llamada,
  `OpenFilesForWriting`, en 3 de 5 rondas, y `hugo-03` terminó con una respuesta vacía
  en 1 de 5.
- **Ejecuciones en las que el agente no llamó al comando.** El agente decide si llama a
  `sharedgraph`; en el modo Sharedgraph, estas ejecuciones no intentaron ningún comando de consola,
  que es la única forma de llamarlo, y solo buscaron y leyeron ficheros: 89 de 180 (Proyectos pequeños, Haiku), 30 de 90 (Proyectos grandes, Haiku), 30 de 90 (Proyectos grandes, Sonnet).

<!-- measurements:weak:end -->

## graphify usado directamente { #graphify-used-directly }

Los dos modos con grafo no reciben las mismas instrucciones: al modo graphify se le dice que consulte
el grafo antes de buscar en los ficheros, y el modo Sharedgraph recibe el texto que recibe una sesión
real.

<!-- measurements:graphify:start -->

| Preguntas y modelo | Modo | Totalmente correctas | Tokens medios | Coste medio (USD) | Llamadas |
| --- | --- | --- | --- | --- | --- |
| Proyectos pequeños, Haiku | Sin grafo | 174/180 | 51,7k | 0,0017 | 2,5 |
| Proyectos pequeños, Haiku | graphify | 174/180 | 49,8k | 0,0019 | 2,4 |
| Proyectos pequeños, Haiku | Sharedgraph | 177/180 | 43,1k | 0,0013 | 2,2 |
| Proyectos grandes, Haiku | Sin grafo | 86/90 | 62,8k | 0,0023 | 4,0 |
| Proyectos grandes, Haiku | graphify | 87/90 | 75,4k | 0,0029 | 4,2 |
| Proyectos grandes, Haiku | Sharedgraph | 86/90 | 42,8k | 0,0015 | 2,0 |
| Proyectos grandes, Sonnet | Sin grafo | 88/90 | 49,9k | 0,0197 | 2,7 |
| Proyectos grandes, Sonnet | graphify | 87/90 | 50,3k | 0,0240 | 2,4 |
| Proyectos grandes, Sonnet | Sharedgraph | 89/90 | 31,2k | 0,0101 | 1,2 |

Donde graphify usado directamente lo hizo mejor que Sharedgraph:

- Proyectos pequeños, Haiku, menos tokens medios: "A qué llama" 56,3k frente a 58,5k; "Encontrar un fichero" 32,7k frente a 33,3k.
- Proyectos grandes, Haiku, más respuestas totalmente correctas: todos los proyectos 87/90 frente a 86/90; hugo 28/30 frente a 26/30.

<!-- measurements:graphify:end -->

## Límites { #limits }

- Las preguntas se escribieron para esta medición, por los autores de la herramienta, con la prueba de
  cada respuesta anotada en los ficheros de preguntas. Son pocas, y tratan de quién llama, a qué se
  llama, impacto, recorridos, ubicaciones y ausencias, que no es todo lo que se le pregunta a un agente.
- Pocos proyectos y lenguajes; otro proyecto puede comportarse de otra forma. Uno de ellos, octoform,
  es del mismo autor que la herramienta.
- Los intervalos dicen cuánto depende el resultado de qué preguntas salieron de estas. No dicen nada
  de otros proyectos ni de otros tipos de pregunta.
- El coste es el que indicó Claude Code en cada ejecución. Depende de lo que ya hubiera en la caché de
  prompts, así que los tokens se comparan mejor que el coste.
- Los modelos y Claude Code cambian; las cifras son de la fecha y las versiones del
  [método](method.md#versions).
- No se publican tiempos de respuesta: otros programas se ejecutaban en el equipo durante la medición.

## Datos en bruto { #raw-data }

Las ejecuciones, las preguntas, las estadísticas y los programas que las calculan están en la carpeta
`benchmark` de
[hector-ae21/ai_sharedgraph](https://github.com/hector-ae21/ai_sharedgraph/tree/v1.0.0/benchmark). El
[método](method.md) explica cómo se ejecutaron y cómo repetirlas.
