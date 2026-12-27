---
title: Método
description: Qué se compara, qué preguntas se hacen, qué se mide y cómo se ejecuta.
---

# Método { #method }

## Qué se compara { #what-is-compared }

1. Un agente sin grafo.
2. Un agente con el grafo y los comandos del motor.
3. Un agente con `sharedgraph`.

## Tipos de pregunta { #types-of-question }

| Tipo | Ejemplo | Cómo se comprueba la respuesta |
| --- | --- | --- |
| Quién llama a qué | ¿Qué funciones llaman a X? | Revisión del código |
| Impacto | ¿Qué cambia si cambia la firma de X? | Revisión del código |
| Recorrido | ¿Cómo se llega de X a Y? | Revisión del código |
| Localizar | ¿Dónde se valida la contraseña? | Fichero y línea |
| Arquitectura | ¿Qué módulos dependen de X? | Importaciones reales |
| Tarea completa | Corregir un fallo ya resuelto en el historial | Las pruebas de ese cambio |
| Donde el grafo no debería ayudar | Texto, configuración, estilos | Fichero y línea |

El último tipo es obligatorio. Muestra cuándo no merece la pena usar el grafo.

## Qué se mide { #what-is-measured }

- Acierto (precisión y cobertura), tokens de entrada, salida y caché, coste,
  turnos, llamadas a herramientas y tiempo.
- Las ejecuciones fallidas, contadas aparte y siempre publicadas.
- El coste de construir y actualizar un grafo, y a partir de cuántas preguntas se
  amortiza.
- El tamaño publicado, el tiempo de descarga y el tiempo que se añade al empezar
  una sesión.
- Lo que ahorra un equipo cuando una persona construye el grafo y las demás lo
  descargan.

## Cómo se ejecuta { #how-the-runs-are-made }

- Al menos seis proyectos públicos de lenguajes y tamaños distintos, tres de ellos
  de otros autores, cada uno en un commit fijado. Los proyectos privados no se
  publican.
- Al menos 30 preguntas. Un tercio no se usa para ajustar la herramienta y se mide
  una sola vez por versión.
- Cinco repeticiones de cada combinación, con al menos dos modelos. Se dan la
  mediana y la dispersión, no solo la media.
- Orden aleatorio, sin configuración personal ni memoria del agente, y la misma
  versión de Claude Code.
- Los datos en bruto, las preguntas y el programa son públicos, para que cualquiera
  lo repita.

Cada versión repite la medición.
