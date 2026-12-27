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
| Proyectos pequeños, Haiku | -17 % (de -29 % a -4 %) | -0,0004 (de -0,0008 a -0,0001) | -0,6 (de -1,3 a -0,1) | +1 (de 0 a +3) |
| Proyectos grandes, Haiku | -26 % (de -35 % a -14 %) | -0,0007 (de -0,0012 a -0,0004) | -1,7 (de -2,8 a -0,8) | -1 (de -4 a +2) |
| Proyectos grandes, Sonnet | -36 % (de -45 % a -24 %) | -0,0089 (de -0,0148 a -0,0031) | -1,5 (de -2,3 a -0,8) | +4 (de 0 a +11) |

**No se observa ninguna diferencia en las respuestas correctas:** todos los intervalos de la
última columna incluyen el cero.

<!-- measurements:comparison:end -->

## Gráficos { #charts }

<!-- measurements:charts:start -->

![Tokens medios por pregunta según el tipo, proyectos grandes, Haiku](../assets/measurements/es/tokens-haiku-light.svg#only-light){ .site-chart }
![Tokens medios por pregunta según el tipo, proyectos grandes, Haiku](../assets/measurements/es/tokens-haiku-dark.svg#only-dark){ .site-chart }
![Tokens medios por pregunta según el tipo, proyectos grandes, Haiku](../assets/measurements/es/narrow-tokens-haiku-light.svg#only-light){ .site-chart-narrow }
![Tokens medios por pregunta según el tipo, proyectos grandes, Haiku](../assets/measurements/es/narrow-tokens-haiku-dark.svg#only-dark){ .site-chart-narrow }

![Tokens medios por pregunta según el tipo, proyectos grandes, Sonnet](../assets/measurements/es/tokens-sonnet-light.svg#only-light){ .site-chart }
![Tokens medios por pregunta según el tipo, proyectos grandes, Sonnet](../assets/measurements/es/tokens-sonnet-dark.svg#only-dark){ .site-chart }
![Tokens medios por pregunta según el tipo, proyectos grandes, Sonnet](../assets/measurements/es/narrow-tokens-sonnet-light.svg#only-light){ .site-chart-narrow }
![Tokens medios por pregunta según el tipo, proyectos grandes, Sonnet](../assets/measurements/es/narrow-tokens-sonnet-dark.svg#only-dark){ .site-chart-narrow }

![Respuestas totalmente correctas por proyecto, Haiku](../assets/measurements/es/correct-haiku-light.svg#only-light){ .site-chart }
![Respuestas totalmente correctas por proyecto, Haiku](../assets/measurements/es/correct-haiku-dark.svg#only-dark){ .site-chart }
![Respuestas totalmente correctas por proyecto, Haiku](../assets/measurements/es/narrow-correct-haiku-light.svg#only-light){ .site-chart-narrow }
![Respuestas totalmente correctas por proyecto, Haiku](../assets/measurements/es/narrow-correct-haiku-dark.svg#only-dark){ .site-chart-narrow }

![Respuestas totalmente correctas por proyecto, Sonnet](../assets/measurements/es/correct-sonnet-light.svg#only-light){ .site-chart }
![Respuestas totalmente correctas por proyecto, Sonnet](../assets/measurements/es/correct-sonnet-dark.svg#only-dark){ .site-chart }
![Respuestas totalmente correctas por proyecto, Sonnet](../assets/measurements/es/narrow-correct-sonnet-light.svg#only-light){ .site-chart-narrow }
![Respuestas totalmente correctas por proyecto, Sonnet](../assets/measurements/es/narrow-correct-sonnet-dark.svg#only-dark){ .site-chart-narrow }

<!-- measurements:charts:end -->

## Dónde no ayuda { #where-it-does-not-help }

<!-- measurements:weak:start -->

- **Encontrar un fichero, o preguntar por algo que no existe.** Cambio en los tokens medios: +5 % (Proyectos pequeños, Haiku), +5 % (Proyectos grandes, Haiku), +1 % (Proyectos grandes, Sonnet).
- **Los proyectos pequeños ganan menos.** Los tokens totales cambian -17 % con Haiku en los pequeños y -26 % con Haiku y -36 % con Sonnet en los grandes.
- **Otros tipos de pregunta sin ahorro en tokens medios:** "Quién lo llama" +1 % (Proyectos pequeños, Haiku), "A qué llama" +6 % (Proyectos pequeños, Haiku).
- **Respuestas totalmente correctas:** hugo con Haiku tuvo 27/30 con Sharedgraph y 29/30 sin grafo.
- **Hugo con Haiku**, respuestas leídas a mano. `hugo-03` pide quién llama dentro de un paquete;
  el grafo lista también llamadas de fuera, y en 2 de 5 rondas el modelo no las descartó.
  `hugo-01` omitió una llamada en 1 de 5 rondas.
- **Ejecuciones en las que el agente no llamó al comando.** El agente decide si llama a
  `sharedgraph`; en el modo Sharedgraph, estas ejecuciones no intentaron ningún comando de consola,
  que es la única forma de llamarlo, y solo buscaron y leyeron ficheros: 111 de 180 (Proyectos pequeños, Haiku), 31 de 90 (Proyectos grandes, Haiku), 30 de 90 (Proyectos grandes, Sonnet).

<!-- measurements:weak:end -->

## graphify usado directamente { #graphify-used-directly }

Los dos modos con grafo no reciben las mismas instrucciones: al modo graphify se le dice que consulte
el grafo antes de buscar en los ficheros, y el modo Sharedgraph recibe el texto que recibe una sesión
real.

<!-- measurements:graphify:start -->

| Preguntas y modelo | Modo | Totalmente correctas | Tokens medios | Coste medio (USD) | Llamadas |
| --- | --- | --- | --- | --- | --- |
| Proyectos pequeños, Haiku | Sin grafo | 175/180 | 79,6k | 0,0020 | 2,7 |
| Proyectos pequeños, Haiku | graphify | 171/180 | 73,2k | 0,0022 | 2,3 |
| Proyectos pequeños, Haiku | Sharedgraph | 177/180 | 66,1k | 0,0016 | 2,1 |
| Proyectos grandes, Haiku | Sin grafo | 88/90 | 92,1k | 0,0026 | 3,9 |
| Proyectos grandes, Haiku | graphify | 90/90 | 96,5k | 0,0027 | 3,6 |
| Proyectos grandes, Haiku | Sharedgraph | 87/90 | 68,6k | 0,0018 | 2,2 |
| Proyectos grandes, Sonnet | Sin grafo | 84/90 | 77,3k | 0,0243 | 2,8 |
| Proyectos grandes, Sonnet | graphify | 87/90 | 76,8k | 0,0271 | 2,6 |
| Proyectos grandes, Sonnet | Sharedgraph | 88/90 | 49,8k | 0,0154 | 1,3 |

Donde graphify usado directamente lo hizo mejor que Sharedgraph:

- Proyectos pequeños, Haiku, menos tokens medios: "Quién lo llama" 74,5k frente a 74,7k; "A qué llama" 81,3k frente a 91,0k; "Encontrar un fichero" 49,4k frente a 52,2k.
- Proyectos grandes, Haiku, más respuestas totalmente correctas: todos los proyectos 90/90 frente a 87/90; hugo 30/30 frente a 27/30.
- Proyectos grandes, Haiku, menos tokens medios: "No existe" 50,3k frente a 51,4k.
- Proyectos grandes, Sonnet, menos tokens medios: "Encontrar un fichero" 50,1k frente a 52,6k.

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
[hector-ae21/ai_sharedgraph](https://github.com/hector-ae21/ai_sharedgraph/tree/v0.1.0/benchmark). El
[método](method.md) explica cómo se ejecutaron y cómo repetirlas.
