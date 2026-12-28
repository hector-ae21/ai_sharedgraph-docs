---
title: Partes interesadas
description: Los roles alrededor de Sharedgraph 1.x, qué le importa a cada uno y los requisitos que lo responden.
---

# Partes interesadas

Un rol no es una persona. Una persona puede tenerlos todos.

| Parte interesada | Interés | Se responde en |
| --- | --- | --- |
| Desarrollador | Una respuesta correcta, y saber lo antiguo que es el grafo | [UC-08](use-cases/query-code.md), BR-04, BR-05, USA-01 |
| Agente de programación | Respuestas acotadas con nombres que se puedan abrir | [UC-11](use-cases/start-session.md), [UC-12](use-cases/serve-tools.md), USA-02, REL-04 |
| Publicador del grafo | Que nadie pierda un grafo más nuevo y que no salga ningún secreto | [UC-04](use-cases/build-graph.md), [UC-05](use-cases/publish-graph.md), SAF-02, SEC-01 |
| Responsable del almacén | Un solo lugar que diga qué proyectos, modelos y firmas se aplican | [UC-02](use-cases/create-store.md), [UC-03](use-cases/list-projects.md), [UC-10](use-cases/verify-store.md), SEC-05 |
| Operador de la tarea programada | Una ejecución que sigue tras un fallo y no entrega ningún token | [UC-06](use-cases/sync-store.md), REL-02, SEC-08 |
| Revisor de seguridad | Fronteras de confianza claras y límites por escrito | [Confianza y flujo de datos](../trust/trust-and-data-flow.md), [riesgos y límites](../verification/risks-and-limits.md) |
| Autor de un script | Códigos y JSON que no cambien en `1.x` | USA-03, COM-01 |
| Autor de un adaptador de motor | Una interfaz pequeña y una batería que diga cuándo está bien | SUP-02, [ADR-013](../decisions/adr-013-a-contract-for-engines.md) |
