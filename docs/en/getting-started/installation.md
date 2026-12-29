---
title: Installation
description: What Sharedgraph needs, how to install it, update it and remove it.
---

# Installation

## Requirements

| Requirement | Used for |
| --- | --- |
| Git 2.38 or later | Reading the project and storing the graphs. The image brings its own |
| Node.js 24 or later | The npm package, and the session hook of the [Claude Code plugin](../guides/claude-code.md). The executables and the image bring their own to run the command |
| An engine: [graphify](https://pypi.org/project/graphifyy/) 0.9.134 or a later 0.9 release, or codebase-memory-mcp 0.13.0 | Building a graph. Only on the computers that build |
| OpenSSH 8.3 or later | Only for [signatures](../guides/signatures.md) |

graphify is the default engine. See [Choose an engine](../guides/choose-an-engine.md).
Sharedgraph finds the engine on `PATH`, or at the absolute path that you set in
[`config.yml`](../reference/configuration.md#config-yml).

## Install the command

Choose one way to install.

=== "npm"

    You need Node.js 24 or later and Git 2.38 or later.

    ```console
    npm install --global sharedgraph@1.3.0
    sharedgraph --version
    ```

    To update, run the same command with the newer version.

=== "Homebrew"

    *Available since 1.3.0.* For macOS and Linux. It does not need Node.js. It needs Git 2.38
    or later. On Linux it installs the executable, with the [requirements](#linux-executables)
    below.

    ```console
    brew install hector-ae21/tap/sharedgraph
    sharedgraph --version
    ```

    To update:

    ```console
    brew update
    brew upgrade hector-ae21/tap/sharedgraph
    ```

=== "Scoop"

    *Available since 1.3.0.* For Windows. It does not need Node.js. It needs Git 2.38 or later.

    ```console
    scoop bucket add hector-ae21 https://github.com/hector-ae21/scoop-bucket
    scoop install hector-ae21/sharedgraph
    sharedgraph --version
    ```

    To update:

    ```console
    scoop update
    scoop update sharedgraph
    ```

=== "PyPI"

    *Available since 1.3.0.* For Windows, macOS 13 or later and Linux. It brings the executable
    and does not need Node.js. It needs Git 2.38 or later. On Linux it has the
    [requirements](#linux-executables) below. Install it with pipx:

    ```console
    pipx install sharedgraph==1.3.0
    sharedgraph --version
    ```

    Or with uv:

    ```console
    uv tool install sharedgraph==1.3.0
    sharedgraph --version
    ```

    To update, run `pipx install --force` or `uv tool install` with the newer version.

=== "Executable"

    *Available since 1.3.0.* It does not need Node.js. It needs Git 2.38 or later. Each
    [release](https://github.com/hector-ae21/ai_sharedgraph/releases) has one archive for every
    system (`linux`, `macos`, `windows`) and processor (`x64`, `arm64`), and a `SHA256SUMS`
    file. Download the archive of your machine and `SHA256SUMS` into the same folder, check the
    archive and unpack it. Change the file name to the system and processor that you downloaded.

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

    On Linux and macOS the check prints `OK` for the archive; on Windows it prints `True`. Do not
    use an archive that does not pass it. Then put `sharedgraph` in a folder of your `PATH`.

    The Windows and macOS executables are not signed with a paid certificate, so the system may
    show a warning. They ignore `NODE_OPTIONS`.

    To update, download and check the new archive, and replace the file.

=== "Container image"

    *Available since 1.3.0.* The image is for `linux/amd64` and `linux/arm64`. It is published
    as `ghcr.io/hector-ae21/sharedgraph`, and as `hectorarrechea/sharedgraph` on Docker Hub. It
    needs neither Node.js nor Git on your computer. It is for querying graphs, from a terminal or
    over MCP. Run it in the folder of your project:

    ```console
    docker run --rm -v "$PWD:/work:ro" -v sharedgraph:/home/node/.sharedgraph ghcr.io/hector-ae21/sharedgraph:1.3.0 pull
    docker run --rm -v "$PWD:/work:ro" -v sharedgraph:/home/node/.sharedgraph ghcr.io/hector-ae21/sharedgraph:1.3.0 callers parseConfig
    ```

    The image can:

    - download graphs with `pull` and answer `status`, `callers`, `calls`, `path` and `impact`;
    - serve the [MCP tools](../reference/mcp-tools.md#run-the-server-from-the-image);
    - check signed graphs, because it holds `ssh-keygen`.

    The image cannot:

    - build graphs, because it holds no engine, so it neither publishes a build nor runs `sync`;
    - reach a store over SSH, because it has no SSH client. It reaches stores over HTTPS. For a
      private one, give Git a credential helper through its `GIT_CONFIG_COUNT` variables;
    - run `setup`, `uninstall`, `hook` or `measure`, which work on the coding agents of a computer.

    It runs as user 1000 and keeps its copies of the graphs in `/home/node/.sharedgraph`; mount a
    volume there to keep them. Git in the image trusts every mounted folder, whoever owns it.

    To update, change the tag to the newer version.

## Linux executables

The Linux executables, also the ones that Homebrew and PyPI install, need glibc. They are tried on
Debian 12, Ubuntu 22.04 and Fedora 45 as published, with no library added. The PyPI wheels ask
for glibc 2.28 or later. On Alpine, use the container image.

## Check the installation

```console
sharedgraph doctor
```

In a project that already has a store and a graph:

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

`warn` marks something that is missing but not always needed, such as graphify on a
computer that only downloads graphs. A `fail` makes the command exit 1.

## Connect your coding agent

`sharedgraph setup` installs Sharedgraph into the agents it finds on this computer: the
plugin and its `sharedgraph` skill into Claude Code, and the MCP server into Codex, Cursor,
Gemini CLI and GitHub Copilot CLI. See [Coding agents](../guides/coding-agents.md).

The session hook of the Claude Code plugin is a script that runs with `node`. Without Node.js
on `PATH`, Claude Code is not told about the graph when a session starts.

## Update

Update the way you installed it. Then run `sharedgraph setup` again if Node.js or Sharedgraph
moved, which can happen with each update of Homebrew or Scoop, and update the plugin from `/plugin` in Claude Code. Coming from 0.x,
read [Update from 0.x](../guides/update-from-0x.md).

## Remove

```console
sharedgraph uninstall
```

Then remove the program the way you installed it: `npm uninstall --global sharedgraph`,
`brew uninstall sharedgraph`, `scoop uninstall sharedgraph`, `pipx uninstall sharedgraph`,
`uv tool uninstall sharedgraph`, or delete the executable.

`uninstall` takes out what `setup` added. Settings and local copies stay in
`~/.sharedgraph/`; delete that folder to remove them. Sharedgraph writes nothing inside your
projects.

## Next step

Follow the [quick start](quick-start.md).
