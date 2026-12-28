---
title: Vista de contenedores
description: Los procesos y los almacenes de datos de Sharedgraph 1.x y lo que cruza entre ellos.
---

# Vista de contenedores

<div class="site-diagram" role="region" aria-label="Diagrama UML de contenedores desplazable" tabindex="0" markdown>

![El comando sharedgraph, iniciado directamente, por un hook o por MCP, lee un clon, usa su carpeta y un motor, y llega a un almacén](../../../assets/diagrams/container-view.svg){ width="713" height="626" }

</div>

[Abrir el código PlantUML](../../../assets/diagrams/sources/container-view.puml)

## Contenedores { #containers }

| Contenedor | Tecnología | Responsabilidad |
| --- | --- | --- |
| `sharedgraph` | Un proceso de Node.js para cada comando | Todo lo que hace un comando. Termina cuando termina el comando. |
| Servidor MCP | El mismo programa, ejecutando `sharedgraph mcp` | Convertir llamadas a herramientas en comandos hasta que se cierra su entrada |
| Hook de sesión | Un script pequeño del plugin | Encontrar el comando instalado e iniciarlo |
| Motor | Un programa independiente | Convertir una carpeta de código en un grafo |
| Carpeta de Sharedgraph | Ficheros y repositorios Git bare | Configuración, copias de grafos, bloqueos y anotaciones |
| Almacén | Un repositorio Git en un servidor | La lista de proyectos y sus últimos grafos |

No hay ningún servicio de Sharedgraph. Entre dos comandos no se ejecuta nada, salvo un
`pull` que inició una sesión.

## Qué cruza cada frontera { #what-crosses-each-border }

| De dónde a dónde | Qué cruza |
| --- | --- |
| Del clon a `sharedgraph` | Nombres de ficheros, texto y commits, leídos con Git |
| De `sharedgraph` al motor | Una carpeta con los ficheros de un commit, y los argumentos |
| Del motor a `sharedgraph` | Un fichero de grafo, y un informe cuando lo hay |
| Entre `sharedgraph` y el almacén | Una rama por grafo, con fetch y push |
| De `sharedgraph` al agente | Texto acotado |

## La carpeta de Sharedgraph { #the-home-folder }

Contiene lo que no debe estar en un proyecto. Su estructura no es una interfaz, salvo
`config.yml`. Los ficheros se listan en
[configuración](../../reference/configuration.md#files-on-each-computer).
