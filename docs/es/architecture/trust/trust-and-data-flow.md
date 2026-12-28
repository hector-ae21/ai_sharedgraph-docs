---
title: Confianza y flujo de datos
description: En qué confía Sharedgraph 1.x, qué trata como datos y qué sale del equipo.
---

# Confianza y flujo de datos

<div class="site-diagram" role="region" aria-label="Diagrama UML de confianza y flujo de datos desplazable" tabindex="0" markdown>

![Se confía en el usuario, en config.yml y en la carpeta de Sharedgraph; no en un clon ni en un almacén; solo el motor llega a un modelo](../../../assets/diagrams/trust-and-data-flow.svg){ width="607" height="591" }

</div>

[Abrir el código PlantUML](../../../assets/diagrams/sources/trust-and-data-flow.puml)

## En qué se confía { #trusted }

| Elemento | Por qué |
| --- | --- |
| El usuario y `config.yml` | Dice qué almacenes, firmantes y motores se aplican. Solo lo escribe el usuario |
| La carpeta de Sharedgraph | Es privada del usuario. `doctor` lo dice cuando no lo es |
| Los programas de `PATH` | Git, `ssh-keygen` y los motores. Nunca es uno de ellos un programa que está dentro de un proyecto |

## En qué no se confía { #not-trusted }

| Elemento | Qué protege al usuario |
| --- | --- |
| Un clon | Se lee sin ejecutar un hook, un filtro ni un asistente que configure, y sin descargar lo que falta |
| `sharedgraph.yml` | Se rechazan las claves desconocidas y los valores inseguros. Puede hacer una política más estricta, nunca más laxa |
| Un grafo publicado | Nombres conocidos, tamaños, sumas de comprobación, recuentos y, cuando lo pide una política, una firma |
| El texto de un grafo | Se limpia y se acota antes de imprimirlo |
| Las raíces que envía un cliente MCP | Solo se abren carpetas locales |

La página de [seguridad](../../concepts/security.md) lista las comprobaciones. Aquí ves
dónde está cada una.

## Qué puede hacer quien escribe en el almacén { #what-a-writer-of-the-store-can-do }

Quien puede hacer push a un almacén puede sustituir sus grafos, su lista y sus ajustes.
Así que puede:

- dar respuestas falsas a quienes no exigen firmas;
- nombrar un modelo para un proyecto, que sigue necesitando el acuerdo de quien
  construye;
- permitir un hallazgo del escaneo de secretos de las clases que se pueden permitir.

No puede iniciar un programa en otro equipo, elegir los firmantes de quien lee, ni hacer
que acepte un grafo sin firmar cuando su política es `require`.

## Qué sale del equipo { #what-leaves-the-computer }

| Datos | Hacia dónde | Cuándo |
| --- | --- | --- |
| El grafo, su informe y sus metadatos | El almacén | `publish` y `sync` |
| `sharedgraph.yml`, el README y la tarea | El almacén | Los comandos que cambian la lista |
| Documentos, artículos e imágenes de un proyecto | El modelo que nombra el proyecto | `build` y `sync`, tras el acuerdo |
| Los nombres de un almacén | Una carpeta que tú eliges | `site` |

Un grafo contiene nombres de ficheros, funciones y tipos, y lo que añade el motor, como
los comentarios. No tiene código fuente. Quien lee un almacén puede leer esos nombres.

No hay telemetría. Los recuentos locales se quedan en la carpeta de Sharedgraph.

## Credenciales { #credentials }

Sharedgraph no guarda tokens. Git inicia sesión con lo que el usuario ha configurado, y
nunca puede preguntar en mitad de un comando. Una contraseña en una dirección se
descarta, y no se imprime. La clave de firma se da a `ssh-keygen` por su ruta, y
Sharedgraph no la lee.

## Evidencia { #evidence }

-
  [`src/core/exec.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/core/exec.ts),
  [`src/core/executable.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/core/executable.ts),
  [`src/core/private.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/core/private.ts),
  [`src/core/text.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/core/text.ts)
-
  [`programs.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/programs.test.ts):
  "a program in the project folder is never started in place of git or graphify"
-
  [`hardening.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/hardening.test.ts):
  "reading a project leaves its index alone and runs no hook"
-
  [`hardening.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/hardening.test.ts):
  "reading a project never fetches a missing object through what its configuration names"
-
  [`private.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/private.test.ts):
  "the home folder and what it holds are private to their user"
-
  [`project.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/core/project.test.ts):
  "credentials never reach the identity or the message"
