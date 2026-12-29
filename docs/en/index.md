---
title: Share the knowledge graph of every project with your team
description: Sharedgraph shares the knowledge graph of every project with your team and its AI agents, using only Git.
hide:
  - toc
---

<div class="site-hero" markdown>

<div class="site-hero__copy" markdown>

<p class="site-eyebrow">Knowledge graphs over Git · Sharedgraph 1.x</p>

# One graph of the code <span>for the whole team</span>

<p class="site-lead">Sharedgraph builds the knowledge graph of a project, publishes
it to a Git repository and lets your team and its AI agents query it. It never
writes inside your project.</p>

<div class="site-actions" markdown>

[Get started](getting-started/installation.md){ .md-button .md-button--primary }
[Read the commands](reference/commands.md){ .md-button }

</div>

</div>

<div class="site-preview" markdown>

<div class="site-logo-row" markdown>

![Sharedgraph logo, an S drawn as a graph of three connected nodes](assets/brand/sharedgraph-logo.svg){ loading=eager width="64" height="64" }

<p>sharedgraph callers parseConfig --deep</p>

</div>

```text
callers of parseConfig (graph 728eb864a9, 0 behind)
loadConfig src/config.js:6
2 startServer src/server.js:4 via loadConfig
3 main src/app.js:4 via startServer
= 3 results, tests left out
```

</div>

</div>

<div class="site-facts" markdown>

<div markdown>**Apache-2.0**<span markdown>License of the tool</span></div>
<div markdown>**Node.js 24+**<span markdown>For the npm package</span></div>
<div markdown>**Git only**<span markdown>Graphs are stored in a repository</span></div>
<div markdown>**1.x**<span markdown>Documented line</span></div>

</div>

## Measured

<!-- measurements:home:start -->

On three large public projects, Claude Code used fewer tokens with Sharedgraph than without
a graph (32% fewer with Haiku and 38% fewer with Sonnet), and no difference in correct answers is shown.
[See the measurements](measurements/index.md).

<!-- measurements:home:end -->

## Three steps

<div class="site-grid" markdown>

<div class="site-card" markdown>

<span class="site-step-number">01 · Build</span>

### Build from a commit

The graph comes from a clean export of one commit. Uncommitted files never reach
a shared graph.

</div>

<div class="site-card" markdown>

<span class="site-step-number">02 · Publish</span>

### Store it in Git

Each project has its own branch in a data repository. Nothing else is needed to
share it.

</div>

<div class="site-card" markdown>

<span class="site-step-number">03 · Query</span>

### Ask who calls what

`callers`, `calls`, `path` and `impact` answer from the graph, with each result
at its file and line.

</div>

</div>

## With your coding agent

Claude Code, Codex, Cursor, Gemini CLI and GitHub Copilot CLI can ask the graph
themselves, so that they stop searching the project file by file. They can list the
callers of a function, what it calls, the path between two functions and what a change
affects. A request in your own words is enough, such as *Who calls parseConfig, directly
or not?*

```bash
sharedgraph setup
```

[Connect your agent](guides/coding-agents.md)

## Safety

<div class="site-grid" markdown>

<div class="site-card" markdown>

### Your project stays untouched

No files, hooks or Git configuration are written inside a project.

</div>

<div class="site-card" markdown>

### A failure does not stop the agent

The session hook always exits 0 and prints nothing when it fails.

</div>

<div class="site-card" markdown>

### Local analysis by default

Nothing goes to an external model unless the `model` of the project allows it.
There is no telemetry.

</div>

</div>

## Find your way

<div class="site-grid site-grid--two" markdown>

<div class="site-card" markdown>

### Get started

Install, build a first graph and share it.

[Open the installation](getting-started/installation.md)

</div>

<div class="site-card" markdown>

### Guides

Updates, groups of projects, coding agents, secrets, signatures and
troubleshooting.

[Open the guides](guides/keep-graphs-up-to-date.md)

</div>

<div class="site-card" markdown>

### Reference

Commands, configuration, graph format, MCP tools and exit codes.

[Open the reference](reference/commands.md)

</div>

<div class="site-card" markdown>

### Architecture

Requirements, structure, behavior, trust and delivery, with diagrams.

[Open the architecture](architecture/index.md)

</div>

<div class="site-card" markdown>

### Measurements

What an agent spent with and without the graph, and where it does not help.

[Open the measurements](measurements/index.md)

</div>

</div>

## Other tools

These tools are separate from Sharedgraph. They manage the settings of a
repository host from a YAML file.

<div class="site-grid site-grid--two" markdown>

<div class="site-card" markdown>

### GitHub

Octoform has a site of its own.

[Open the Octoform documentation](https://hector-ae21.github.io/octoform-docs/)

</div>

<div class="site-card" markdown>

### GitLab

Kitsuform has a site of its own.

[Open the Kitsuform documentation](https://hector-ae21.github.io/kitsuform-docs/)

</div>

</div>
