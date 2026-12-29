---
title: Glosario
description: Las palabras de las páginas de arquitectura de Sharedgraph, cada una con un solo significado.
---

# Glosario

| Palabra | Significado |
| --- | --- |
| Agente | Un agente de programación, como Claude Code o Codex |
| Paquete | Los ficheros de un grafo: `graph.json.gz`, `meta.json` y, cuando los hay, `report.md` y `meta.json.sig` |
| Copia de trabajo | Los ficheros de un proyecto como están ahora, confirmados o no |
| Copia | El paquete que un equipo tiene de un proyecto, construido en él o descargado |
| Motor | El programa que convierte una carpeta de código en un grafo |
| Huella | Un texto que nombra el lugar de un hallazgo del escaneo de secretos, y nada de su valor |
| Grafo | Nodos para ficheros, funciones y tipos, y aristas como `calls` |
| Grupo | Proyectos de un almacén que trabajan juntos |
| Carpeta de Sharedgraph | `~/.sharedgraph`, o la carpeta de `SHAREDGRAPH_HOME` |
| Clave de un proyecto | `host/owner/name` en minúsculas, tomado de su remoto `origin` |
| Lease | La revisión que un push espera encontrar. El servidor lo rechaza cuando encuentra otra |
| Rama listada | La rama principal de un proyecto en el almacén. Siempre tiene grafo |
| Rama elegida | Una rama de la que el almacén guarda un grafo: la listada y las que nombra `branches` |
| Política de modelos | Qué modelo puede leer los ficheros de un proyecto: `none`, `local`, `gemini` o `claude` |
| Enlace probado | Un uso en otro proyecto que escribe el nombre completo de lo que usa |
| Revisión | El árbol o commit que contiene un grafo en el almacén. No es el commit del proyecto |
| Firmante | Un nombre con una clave pública en la que confía un usuario |
| Almacén | El repositorio Git que lista proyectos y contiene sus grafos |
| Sin resolver | Una llamada que se encontró y no se pudo asignar a una sola definición |
