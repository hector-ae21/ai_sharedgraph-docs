---
title: Registro de cambios
description: Cambios de cada versión de Sharedgraph.
---

# Registro de cambios { #changelog }

## 0.1.0 - 2026-12-27 { #010 }

La primera versión.

- **Almacenes.** Guarda los grafos de tus proyectos en un repositorio Git tuyo. `init` crea el
  almacén y `add` apunta un proyecto en él.
- **Compartir.** `build` hace un grafo del commit actual con graphify, `publish` lo comparte y
  `pull` lo descarga. Puedes consultar un grafo en cuanto está construido.
- **Consultas.** `callers`, `calls` y `path` responden con el grafo y con una búsqueda de texto
  en el proyecto.
- **Mantenimiento.** `status` dice qué grafo tiene un proyecto y `doctor` comprueba lo que hace
  falta. `setup` y `uninstall` añaden Sharedgraph a Claude Code y lo quitan.
- **Medir.** `measure` compara respuestas con y sin el grafo con tus propias preguntas.
- **Varios proyectos.** `-C <folder>` ejecuta cualquier comando en otra carpeta, y
  `pull --under <folder>` descarga los grafos de todos los proyectos que haya debajo de una.
- **Plugin de Claude Code.** Una sesión nueva recibe qué grafo tiene el proyecto, y una skill
  enseña al agente a consultarlo.
- **Esquemas.** Esquemas JSON de `sharedgraph.yml` y `meta.json`.
- **Seguridad.** Los proyectos y los almacenes se tratan como no fiables: su contenido no
  ejecuta ningún programa ni puede hacerse pasar por la salida de la herramienta.
