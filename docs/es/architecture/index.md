---
title: Arquitectura
description: Recorre los requisitos, la estructura del software, el comportamiento, la confianza, la entrega y la verificación de Sharedgraph 1.x.
---

# Arquitectura

Estas vistas explican cómo Sharedgraph `1.x` convierte un commit de un proyecto en un
grafo, lo comparte en un repositorio Git y responde preguntas con él. Describen la
versión `1.3.0` y se han escrito a partir de su código y sus pruebas.

Cada diagrama se dibuja desde un código PlantUML versionado. El sitio sirve ficheros SVG
estáticos y no envía nada a un servicio de diagramas externo.

## Por dónde empezar { #where-to-start }

| Si quieres | Lee |
| --- | --- |
| Decidir si Sharedgraph te encaja | [Visión](requirements/vision.md), y después [riesgos y límites](verification/risks-and-limits.md) |
| Saber qué promete un comando | [Especificaciones de casos de uso](requirements/use-cases/index.md) |
| Saber por qué una respuesta dice lo que dice | [La copia que responde](behavior/the-copy-that-answers.md) y [responder a una pregunta](behavior/answering-a-question.md) |
| Revisar su seguridad | [Confianza y flujo de datos](trust/trust-and-data-flow.md), [comprobación de firmas](behavior/signature-checks.md) y los [requisitos de seguridad](requirements/supplementary-specification.md#security) |
| Cambiar el código o añadir un motor | [Componentes en ejecución](software/runtime-components.md), [realizaciones de casos de uso](software/use-case-realizations.md) y las [decisiones](decisions/index.md) |
| Comprobar una afirmación | [Matriz de trazabilidad](verification/traceability-matrix.md) |

## Requisitos { #requirements }

| Página | Propósito |
| --- | --- |
| [Introducción a los requisitos](requirements/index.md) | Listar las páginas de requisitos y un orden para leerlas. |
| [Visión](requirements/vision.md) | Enunciar el problema, las funciones, lo que queda fuera y las restricciones. |
| [Partes interesadas](requirements/stakeholders.md) | Conectar cada rol con su interés y con dónde se responde. |
| [Glosario](requirements/glossary.md) | Fijar el significado de las palabras que se usan aquí. |
| [Contexto del operador](requirements/operator-context.md) | Mostrar los estados entre un comando instalado y una respuesta. |
| [Contexto del sistema](requirements/system-context.md) | Mostrar quién inicia Sharedgraph y con qué habla. |
| [Actores y casos de uso](requirements/actors-and-use-cases.md) | Relacionar cada rol con sus objetivos. |
| [Especificaciones de casos de uso](requirements/use-cases/index.md) | Especificar las doce conversaciones. |
| [Especificación complementaria](requirements/supplementary-specification.md) | Dar las reglas que se cumplen en todas ellas, con su evidencia. |

## Estructura del software { #software-structure }

| Página | Propósito |
| --- | --- |
| [Vista de contenedores](software/container-view.md) | Mostrar los procesos y los datos que los rodean. |
| [Componentes en ejecución](software/runtime-components.md) | Mostrar las carpetas del código y cuál puede llamar a cuál. |
| [Modelo de dominio](software/domain-model.md) | Nombrar las entidades y cómo se relacionan. |
| [Vista de despliegue](software/deployment-view.md) | Mostrar dónde se ejecuta y qué necesita cada lugar. |
| [Realizaciones de casos de uso](software/use-case-realizations.md) | Seguir tres comandos por el código. |

## Comportamiento { #behavior }

| Página | Propósito |
| --- | --- |
| [Construir un grafo](behavior/building-a-graph.md) | De un commit a un paquete comprobado. |
| [Publicar y descargar](behavior/publishing-and-fetching.md) | La estructura del almacén, las carreras, los reintentos y las comprobaciones. |
| [La copia que responde](behavior/the-copy-that-answers.md) | Cómo se eligen el almacén y el grafo, y cómo se dice su antigüedad. |
| [Responder a una pregunta](behavior/answering-a-question.md) | Cómo se unen el grafo y el texto de los ficheros. |
| [El escaneo de secretos](behavior/the-secret-scan.md) | Qué se busca y qué se puede permitir. |
| [Comprobación de firmas](behavior/signature-checks.md) | Qué política se aplica y qué detiene un grafo viejo o copiado. |
| [Enlaces entre proyectos](behavior/links-between-projects.md) | Qué puede probar un grupo y qué solo sospecha. |
| [Sesiones y MCP](behavior/sessions-and-mcp.md) | Qué ocurre cuando empieza un agente y cuando llama a una herramienta. |
| [Instalación en los agentes](behavior/installing-into-agents.md) | Cómo se cambia un fichero de configuración y cómo se devuelve. |

## Confianza y entrega { #trust-and-delivery }

| Página | Propósito |
| --- | --- |
| [Confianza y flujo de datos](trust/trust-and-data-flow.md) | Mostrar en qué se confía, en qué no y qué sale del equipo. |
| [Ejecución en CI](delivery/running-in-ci.md) | Explicar la tarea programada y los tokens que recibe. |
| [Pipeline de publicación](delivery/release-pipeline.md) | Seguir una versión desde una pull request hasta npm y este sitio. |

## Decisiones y verificación { #decisions-and-verification }

| Página | Propósito |
| --- | --- |
| [Decisiones de arquitectura](decisions/index.md) | Registrar qué se decidió, qué se deriva de ello y la evidencia. |
| [Matriz de trazabilidad](verification/traceability-matrix.md) | Conectar cada caso de uso y requisito con el código y las pruebas. |
| [Riesgos y límites](verification/risks-and-limits.md) | Nombrar lo que aún puede sorprender a un usuario cuidadoso. |

## Propiedades que se cumplen en todas partes { #properties-that-hold-everywhere }

- No se escribe nada dentro de un proyecto: ni un fichero, ni un hook, ni un ajuste de
  Git.
- Un grafo es siempre el grafo de un commit, y cada respuesta nombra ese commit.
- Un grafo con un hallazgo del escaneo de secretos no se publica, tampoco con `--force`.
- Lo que viene de un proyecto o de un almacén son datos. Nunca inicia un programa.
- Ningún contenido llega a un modelo fuera del equipo salvo que el proyecto nombre ese
  modelo y una persona esté de acuerdo.
