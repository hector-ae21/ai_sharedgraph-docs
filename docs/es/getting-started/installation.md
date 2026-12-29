---
title: Instalación
description: Qué necesita Sharedgraph y cómo instalarlo, actualizarlo y quitarlo.
---

# Instalación { #installation }

## Requisitos { #requirements }

| Requisito | Para qué se usa |
| --- | --- |
| Git 2.38 o posterior | Leer el proyecto y guardar los grafos. La imagen trae el suyo |
| Node.js 24 o posterior | El paquete de npm y el hook de sesión del [plugin de Claude Code](../guides/claude-code.md). Los ejecutables y la imagen traen el suyo para ejecutar el comando |
| Un motor: [graphify](https://pypi.org/project/graphifyy/) 0.9.134 o una versión 0.9 posterior, o codebase-memory-mcp 0.13.0 | Construir un grafo. Solo en los equipos que construyen |
| OpenSSH 8.3 o posterior | Solo para las [firmas](../guides/signatures.md) |

graphify es el motor por defecto. Consulta [Elegir un motor](../guides/choose-an-engine.md).
Sharedgraph busca el motor en `PATH`, o en la ruta absoluta que indiques en
[`config.yml`](../reference/configuration.md#config-yml).

## Instala el comando { #install-the-command }

Elige una forma de instalarlo.

=== "npm"

    Necesitas Node.js 24 o posterior y Git 2.38 o posterior.

    ```console
    npm install --global sharedgraph@1.3.0
    sharedgraph --version
    ```

    Para actualizar, ejecuta el mismo comando con la versión nueva.

=== "Homebrew"

    *Disponible desde 1.3.0.* Para macOS y Linux. No necesita Node.js. Necesita Git 2.38 o
    posterior. En Linux instala el ejecutable, con los [requisitos](#linux-executables) de más
    abajo.

    ```console
    brew install hector-ae21/tap/sharedgraph
    sharedgraph --version
    ```

    Para actualizar:

    ```console
    brew update
    brew upgrade hector-ae21/tap/sharedgraph
    ```

=== "Scoop"

    *Disponible desde 1.3.0.* Para Windows. No necesita Node.js. Necesita Git 2.38 o posterior.

    ```console
    scoop bucket add hector-ae21 https://github.com/hector-ae21/scoop-bucket
    scoop install hector-ae21/sharedgraph
    sharedgraph --version
    ```

    Para actualizar:

    ```console
    scoop update
    scoop update sharedgraph
    ```

=== "PyPI"

    *Disponible desde 1.3.0.* Para Windows, macOS 13 o posterior y Linux. Trae el ejecutable y
    no necesita Node.js. Necesita Git 2.38 o posterior. En Linux tiene los
    [requisitos](#linux-executables) de más abajo. Instálalo con pipx:

    ```console
    pipx install sharedgraph==1.3.0
    sharedgraph --version
    ```

    O con uv:

    ```console
    uv tool install sharedgraph==1.3.0
    sharedgraph --version
    ```

    Para actualizar, ejecuta `pipx install --force` o `uv tool install` con la versión nueva.

=== "Ejecutable"

    *Disponible desde 1.3.0.* No necesita Node.js. Necesita Git 2.38 o posterior. Cada
    [release](https://github.com/hector-ae21/ai_sharedgraph/releases) tiene un archivo para cada
    sistema (`linux`, `macos`, `windows`) y procesador (`x64`, `arm64`), y un fichero
    `SHA256SUMS`. Descarga el archivo de tu máquina y `SHA256SUMS` en la misma carpeta, comprueba
    el archivo y descomprímelo. Cambia el nombre del archivo por el del sistema y el procesador
    que hayas descargado.

    === "Linux"

        ```console
        sha256sum --check --ignore-missing SHA256SUMS
        tar -xzf sharedgraph-1.3.0-linux-x64.tar.gz
        ./sharedgraph --version
        ```

    === "macOS"

        ```console
        shasum -a 256 --check --ignore-missing SHA256SUMS
        tar -xzf sharedgraph-1.3.0-macos-arm64.tar.gz
        ./sharedgraph --version
        ```

    === "Windows"

        ```powershell
        $file = 'sharedgraph-1.3.0-windows-x64.zip'
        $expected = (Select-String -Path SHA256SUMS -SimpleMatch $file).Line.Split(' ')[0]
        (Get-FileHash $file -Algorithm SHA256).Hash -eq $expected
        Expand-Archive $file -DestinationPath sharedgraph
        .\sharedgraph\sharedgraph.exe --version
        ```

    En Linux y macOS la comprobación muestra `OK` para el archivo; en Windows muestra `True`. No
    uses un archivo que no la supere. Después pon `sharedgraph` en una carpeta de tu `PATH`.

    Los ejecutables de Windows y macOS no tienen firma de pago, así que el sistema puede mostrar
    un aviso. Ignoran `NODE_OPTIONS`.

    Para actualizar, descarga y comprueba el archivo nuevo y sustituye el fichero.

=== "Imagen de contenedor"

    *Disponible desde 1.3.0.* La imagen es para `linux/amd64` y `linux/arm64`. Se publica como
    `ghcr.io/hector-ae21/sharedgraph`, y como `hectorarrechea/sharedgraph` en Docker Hub. No
    necesita Node.js ni Git en tu equipo. Sirve para consultar grafos, desde una terminal o por
    MCP. Ejecútala en la carpeta de tu proyecto:

    ```console
    docker run --rm -v "$PWD:/work:ro" -v sharedgraph:/home/node/.sharedgraph ghcr.io/hector-ae21/sharedgraph:1.3.0 pull
    docker run --rm -v "$PWD:/work:ro" -v sharedgraph:/home/node/.sharedgraph ghcr.io/hector-ae21/sharedgraph:1.3.0 callers parseConfig
    ```

    La imagen puede:

    - descargar grafos con `pull` y responder a `status`, `callers`, `calls`, `path` e `impact`;
    - ofrecer las [herramientas MCP](../reference/mcp-tools.md#run-the-server-from-the-image);
    - comprobar grafos firmados, porque contiene `ssh-keygen`.

    La imagen no puede:

    - construir grafos, porque no contiene ningún motor, así que tampoco publica una construcción
      ni ejecuta `sync`;
    - llegar a un almacén por SSH, porque no tiene cliente SSH. Llega a los almacenes por HTTPS.
      Para uno privado, da a Git un asistente de credenciales con sus variables `GIT_CONFIG_COUNT`;
    - ejecutar `setup`, `uninstall`, `hook` ni `measure`, que actúan sobre los agentes de un equipo.

    Se ejecuta como el usuario 1000 y guarda sus copias de los grafos en `/home/node/.sharedgraph`;
    monta ahí un volumen para conservarlas. El Git de la imagen confía en toda carpeta montada, sea
    de quien sea.

    Para actualizar, cambia la etiqueta por la versión nueva.

## Ejecutables de Linux { #linux-executables }

Los ejecutables de Linux, también los que instalan Homebrew y PyPI, necesitan glibc. Se prueban en
Debian 12, Ubuntu 22.04 y Fedora 45 tal como se publican, sin añadir bibliotecas. Los paquetes
de PyPI piden glibc 2.28 o posterior. En Alpine, usa la imagen de contenedor.

## Comprueba la instalación { #check-the-installation }

```console
sharedgraph doctor
```

En un proyecto que ya tiene almacén y grafo:

```text
ok    node: 24.14.0
ok    git: git version 2.52.0.windows.1
ok    home: ~/.sharedgraph is private to its user
ok    config: ~/.sharedgraph (1 store)
ok    engine: graphify 0.9.137
ok    agents: codex, cursor, gemini, copilot
ok    stats: counted only in ~/.sharedgraph/stats.json; stats: false in config.yml turns it off
ok    project: github.com/acme/app
ok    store: https://github.com/acme/graphs.git (3 graphs)
ok    graph: commit 728eb864a9
```

`warn` señala algo que falta pero no siempre hace falta, como graphify en un equipo que solo
descarga grafos. Un `fail` hace que el comando termine con 1.

## Conecta tu agente de programación { #connect-your-coding-agent }

`sharedgraph setup` instala Sharedgraph en los agentes que encuentra en este equipo: el plugin
y su skill `sharedgraph` en Claude Code, y el servidor MCP en Codex, Cursor, Gemini CLI y
GitHub Copilot CLI. Consulta [Agentes de programación](../guides/coding-agents.md).

El hook de sesión del plugin de Claude Code es un script que se ejecuta con `node`. Sin Node.js
en el `PATH`, a Claude Code no se le avisa del grafo al empezar una sesión.

## Actualiza { #update }

Actualiza de la misma forma en que lo instalaste. Después, ejecuta de nuevo
`sharedgraph setup` si Node.js o Sharedgraph han cambiado de sitio, lo que puede pasar con cada
actualización de Homebrew o Scoop, y actualiza el plugin desde
`/plugin` en Claude Code. Si vienes de 0.x, lee
[Actualizar desde 0.x](../guides/update-from-0x.md).

## Quítalo { #remove }

```console
sharedgraph uninstall
```

Después quita el programa de la forma en que lo instalaste: `npm uninstall --global sharedgraph`,
`brew uninstall sharedgraph`, `scoop uninstall sharedgraph`, `pipx uninstall sharedgraph`,
`uv tool uninstall sharedgraph`, o borra el ejecutable.

`uninstall` retira lo que `setup` añadió. Los ajustes y las copias locales se quedan en
`~/.sharedgraph/`; borra esa carpeta para quitarlos. Sharedgraph no escribe nada dentro de tus
proyectos.

## Siguiente paso { #next-step }

Sigue el [inicio rápido](quick-start.md).
