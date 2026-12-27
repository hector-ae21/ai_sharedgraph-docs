---
title: Hoja de ruta
description: Lo que Sharedgraph todavía no hace y lo que se está estudiando.
---

# Hoja de ruta { #roadmap }

## Lo que la 0.1.0 no hace { #what-010-does-not-do }

- Solo construye grafos con graphify.
- `setup` solo lo instala en Claude Code.
- El único modelo externo que un proyecto puede permitir es Gemini.
- No construye ni publica grafos por sí solo. Alguien ejecuta `build` y `publish`; el hook de
  sesión del plugin solo descarga lo publicado.
- Un almacén guarda un grafo por proyecto, el último publicado, sin historial de los
  anteriores.
- No hay ningún comando para quitar un proyecto de un almacén. Edita `sharedgraph.yml` a mano.

## En estudio { #being-studied }

Sin fecha y sin compromiso.

- Limitar `callers` a una carpeta del proyecto. En las
  [mediciones](../measurements/index.md#where-it-does-not-help), una pregunta sobre Hugo pedía
  quién llama dentro de un paquete, el grafo listaba también llamadas de fuera y el modelo no
  siempre las descartó.
