---
title: Método
description: Qué se compara, qué preguntas se hicieron, cómo se ejecutaron y cómo repetirlas.
---

# Método { #method }

## Qué se compara { #what-is-compared }

| Modo | Qué recibe el agente |
| --- | --- |
| Sin grafo | Claude Code con las herramientas Read, Grep y Glob |
| graphify | Lo mismo, más cómo consultar el fichero del grafo con los comandos de graphify antes de buscar |
| Sharedgraph | Lo mismo, más lo que el plugin dice a una sesión y el comando `sharedgraph` |

## Preguntas { #questions }

<!-- measurements:questions:start -->

| Preguntas | Proyectos | Número de preguntas | Modelo | Rondas | Sesiones |
| --- | --- | --- | --- | --- | --- |
| Proyectos pequeños | 6 | 36 | Haiku | 5 | 540 |
| Proyectos grandes | 3 | 18 | Haiku | 5 | 270 |
| Proyectos grandes | 3 | 18 | Sonnet | 5 | 270 |

<!-- measurements:questions:end -->

| Tipo | Ejemplo |
| --- | --- |
| Quién lo llama | ¿Qué métodos llaman a X? |
| A qué llama | ¿A qué funciones llama X? |
| Impacto de un cambio | Si cambia la firma de X, ¿qué funciones la llaman, directamente o no? |
| Camino entre dos | ¿Cuál es la cadena de llamadas más corta de X a Y? |
| Encontrar un fichero | ¿En qué fichero se define X? |
| No existe | Una pregunta sobre algo que no está donde parece |

Una respuesta es totalmente correcta cuando contiene exactamente los nombres o ficheros esperados.

## Cómo se ejecutaron { #how-the-runs-were-made }

- Cada ronda hace cada pregunta una vez en cada modo, cada una en una sesión nueva, en orden
  aleatorio.
- Las sesiones no tienen ajustes personales, plugins ni servidores MCP, y no pueden editar ficheros,
  lanzar agentes ni usar la web.
- Cada proyecto se clona en un commit fijo. Su grafo se construye desde ese commit sin modelo.
- Los tokens por pregunta son la suma de entrada, lecturas y escrituras de caché y salida. Los tokens,
  el coste y las llamadas son medias de las ejecuciones que terminaron; una que no terminó no es
  correcta.

## Versiones { #versions }

<!-- measurements:versions:start -->

- Fecha de las ejecuciones: 2026-12-27.
- Sharedgraph en el commit `c242d47`, anterior a la primera versión.
- graphify 0.9.134.
- Claude Code 2.1.296.
- Modelos, pedidos por su alias: `haiku` (`claude-haiku-5-5`) y `sonnet` (`claude-sonnet-5-6`), como se resolvieron los alias en el equipo que los ejecutó.
- Intervalos: bootstrap pareado sobre las preguntas con semilla fija y 10000 remuestreos.

<!-- measurements:versions:end -->

## Proyectos { #projects }

<!-- measurements:projects:start -->

| Proyecto | Conjunto | Commit |
| --- | --- | --- |
| [express](https://github.com/expressjs/express) | pequeños | `43fca52d28a422c8be48fd489cbd4f2d6152bab6` |
| [flask](https://github.com/pallets/flask) | pequeños | `49943b5a94413a530761350f04e896f76e8d620e` |
| [ripgrep](https://github.com/BurntSushi/ripgrep) | pequeños | `496a9db8afade4e21334133af92fabff15f7cf4e` |
| [gin](https://github.com/gin-gonic/gin) | pequeños | `83c3daf63456e7c05774e27678c345cad2f11a8d` |
| [guzzle](https://github.com/guzzle/guzzle) | pequeños | `69dc6662a952afe802faaf64798b6c3da5697fda` |
| [octoform](https://github.com/hector-ae21/octoform) | pequeños | `a1de2620807528f7b8fb3b3de7f4e4568ccabf23` |
| [django](https://github.com/django/django) | grandes | `bb4be85f88aa6535bcebf2cf2f7ea5661d8b45b5` |
| [laravel](https://github.com/laravel/framework) | grandes | `c01873ecd74dbc98b7cdff1fbbd6ffde9b792292` |
| [hugo](https://github.com/gohugoio/hugo) | grandes | `a6bbad4293536ad2ce1d22e36deef122e5a8ae11` |

<!-- measurements:projects:end -->

## Repetirlo { #repeat-it }

Con Claude Code con la sesión iniciada, y `sharedgraph` y graphify en el `PATH`, ejecuta una ronda desde
la raíz de un clon de [la herramienta](https://github.com/hector-ae21/ai_sharedgraph):

```bash
sharedgraph measure benchmark/questions.yml --out out/base-haiku-1 --model haiku --max-usd 11 --yes
sharedgraph measure benchmark/questions-wide.yml --out out/wide-sonnet-1 --model sonnet --max-usd 16 --yes
```

El comando [measure](../reference/commands.md#sharedgraph-measure) también admite tus propias preguntas.
