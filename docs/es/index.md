---
title: Comparte con tu equipo el grafo de conocimiento de cada proyecto
description: Sharedgraph comparte el grafo de conocimiento de cada proyecto con tu equipo y sus agentes de IA, solo con Git.
hide:
  - toc
---

<div class="site-hero" markdown>

<div class="site-hero__copy" markdown>

<p class="site-eyebrow">Grafos de conocimiento sobre Git · Sharedgraph 0.x</p>

# Un grafo del código <span>para todo el equipo</span>

<p class="site-lead">Sharedgraph construye el grafo de conocimiento de un proyecto,
lo publica en un repositorio Git y permite que tu equipo y sus agentes de IA lo
consulten. Nunca escribe dentro de tu proyecto.</p>

<div class="site-actions" markdown>

[Primeros pasos](getting-started/installation.md){ .md-button .md-button--primary }
[Ver los comandos](reference/commands.md){ .md-button }

</div>

</div>

<div class="site-preview" markdown>

<div class="site-logo-row" markdown>

![Logo de Sharedgraph, tres nodos unidos a un centro común](assets/brand/sharedgraph-logo.svg){ loading=eager }

<p>sharedgraph callers parseConfig --deep</p>

</div>

```text
callers of parseConfig (graph da755e16cd, 0 behind)
loadConfig src/config.js:6
2 startServer src/server.js:4 via loadConfig
3 main src/app.js:4 via startServer
= 3 results, tests left out
```

</div>

</div>

<div class="site-facts" markdown>

<div markdown>**Apache-2.0**<span markdown>Licencia de la herramienta</span></div>
<div markdown>**Node.js 24+**<span markdown>Entorno de ejecución</span></div>
<div markdown>**Solo Git**<span markdown>Los grafos se guardan en un repositorio</span></div>
<div markdown>**0.x**<span markdown>Línea documentada</span></div>

</div>

## Medido { #measured }

<!-- measurements:home:start -->

En tres proyectos públicos grandes, Claude Code gastó menos tokens con Sharedgraph que sin
grafo (un 26 % menos con Haiku y un 36 % menos con Sonnet), y no se observa ninguna diferencia en las respuestas correctas.
[Ver las mediciones](measurements/index.md).

<!-- measurements:home:end -->

## Tres pasos { #three-steps }

<div class="site-grid" markdown>

<div class="site-card" markdown>

<span class="site-step-number">01 · Construye</span>

### Construye desde un commit { #build-from-a-commit }

El grafo sale de una exportación limpia de un commit. Los ficheros sin confirmar
nunca llegan a un grafo compartido.

</div>

<div class="site-card" markdown>

<span class="site-step-number">02 · Publica</span>

### Guárdalo en Git { #store-it-in-git }

Cada proyecto tiene su propia rama en un repositorio de datos. No hace falta nada
más para compartirlo.

</div>

<div class="site-card" markdown>

<span class="site-step-number">03 · Consulta</span>

### Pregunta quién llama a qué { #ask-who-calls-what }

`callers`, `calls` y `path` responden con el grafo y con una búsqueda de texto
exacta en el proyecto.

</div>

</div>

## Seguridad { #safety }

<div class="site-grid" markdown>

<div class="site-card" markdown>

### Tu proyecto no se toca { #your-project-stays-untouched }

No se escriben ficheros, hooks ni configuración de Git dentro de un proyecto.

</div>

<div class="site-card" markdown>

### Un fallo no detiene al agente { #a-failure-does-not-stop-the-agent }

El hook de sesión siempre termina con 0 y no imprime nada cuando falla.

</div>

<div class="site-card" markdown>

### Análisis local por defecto { #local-analysis-by-default }

Nada va a un modelo externo salvo que el `model` del proyecto lo permita. No hay
telemetría.

</div>

</div>

## Encuentra lo que buscas { #find-your-way }

<div class="site-grid site-grid--two" markdown>

<div class="site-card" markdown>

### Primeros pasos { #get-started }

Instala, construye un primer grafo y compártelo.

[Abrir la instalación](getting-started/installation.md)

</div>

<div class="site-card" markdown>

### Guías { #guides }

Claude Code, el repositorio de datos, privacidad y resolución de problemas.

[Abrir la guía de Claude Code](guides/claude-code.md)

</div>

<div class="site-card" markdown>

### Referencia { #reference }

Comandos, configuración, formato del grafo y códigos de salida.

[Abrir la referencia](reference/commands.md)

</div>

<div class="site-card" markdown>

### Mediciones { #measurements }

Qué gastó un agente con y sin el grafo, y dónde no ayuda.

[Abrir las mediciones](measurements/index.md)

</div>

</div>

## Otras herramientas { #other-tools }

Estas herramientas son independientes de Sharedgraph. Gestionan los ajustes de un
servicio de repositorios desde un fichero YAML.

<div class="site-grid site-grid--two" markdown>

<div class="site-card" markdown>

### GitHub { #github }

Octoform tiene su propio sitio.

[Abrir la documentación de Octoform](https://hector-ae21.github.io/octoform-docs/)

</div>

<div class="site-card" markdown>

### GitLab { #gitlab }

Kitsuform tiene su propio sitio.

[Abrir la documentación de Kitsuform](https://hector-ae21.github.io/kitsuform-docs/)

</div>

</div>
