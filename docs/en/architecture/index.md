---
title: Architecture
description: Navigate the requirements, software structure, behavior, trust, delivery and verification views of Sharedgraph 1.x.
---

# Architecture

These views explain how Sharedgraph `1.x` turns one commit of a project into a graph,
shares it through a Git repository, and answers questions with it. They describe version
`1.2.0` and were written from its code and its tests.

Every diagram is drawn from a versioned PlantUML source. The site serves static SVG
files, and sends nothing to an external diagram service.

## Where to start

| If you want to | Read |
| --- | --- |
| Decide whether Sharedgraph fits | [Vision](requirements/vision.md), then [risks and limits](verification/risks-and-limits.md) |
| Know what a command promises | [Use-case specifications](requirements/use-cases/index.md) |
| Know why an answer says what it says | [The copy that answers](behavior/the-copy-that-answers.md) and [answering a question](behavior/answering-a-question.md) |
| Review its security | [Trust and data flow](trust/trust-and-data-flow.md), [signature checks](behavior/signature-checks.md) and the [security requirements](requirements/supplementary-specification.md#security) |
| Change the code, or add an engine | [Runtime components](software/runtime-components.md), [use-case realizations](software/use-case-realizations.md) and the [decisions](decisions/index.md) |
| Check a claim | [Traceability matrix](verification/traceability-matrix.md) |

## Requirements

| Page | Purpose |
| --- | --- |
| [Requirements overview](requirements/index.md) | List the requirements pages and an order to read them in. |
| [Vision](requirements/vision.md) | State the problem, the features, what is left out and the constraints. |
| [Stakeholders](requirements/stakeholders.md) | Connect each role with its interest and where it is answered. |
| [Glossary](requirements/glossary.md) | Fix the meaning of the words used here. |
| [Operator context](requirements/operator-context.md) | Show the states between an installed command and an answer. |
| [System context](requirements/system-context.md) | Show who starts Sharedgraph and what it talks to. |
| [Actors and use cases](requirements/actors-and-use-cases.md) | Relate each role to its goals. |
| [Use-case specifications](requirements/use-cases/index.md) | Specify the twelve conversations. |
| [Supplementary specification](requirements/supplementary-specification.md) | Give the rules that hold in all of them, with evidence. |

## Software structure

| Page | Purpose |
| --- | --- |
| [Container view](software/container-view.md) | Show the processes and the data around them. |
| [Runtime components](software/runtime-components.md) | Show the folders of the code and who may call whom. |
| [Domain model](software/domain-model.md) | Name the entities and how they relate. |
| [Deployment view](software/deployment-view.md) | Show where it runs and what each place needs. |
| [Use-case realizations](software/use-case-realizations.md) | Follow three commands through the code. |

## Behavior

| Page | Purpose |
| --- | --- |
| [Building a graph](behavior/building-a-graph.md) | From a commit to a checked bundle. |
| [Publishing and fetching](behavior/publishing-and-fetching.md) | The layout of the store, races, retries and checks. |
| [The copy that answers](behavior/the-copy-that-answers.md) | How the store and the graph are chosen, and how age is told. |
| [Answering a question](behavior/answering-a-question.md) | How the graph and the text of the checkout are joined. |
| [The secret scan](behavior/the-secret-scan.md) | What is looked for, and what can be allowed. |
| [Signature checks](behavior/signature-checks.md) | Which policy applies, and what stops an old or a copied graph. |
| [Links between projects](behavior/links-between-projects.md) | What a group can prove, and what it only suspects. |
| [Sessions and MCP](behavior/sessions-and-mcp.md) | What happens when an agent starts, and when it calls a tool. |
| [Installing into agents](behavior/installing-into-agents.md) | How a configuration file is changed and given back. |

## Trust and delivery

| Page | Purpose |
| --- | --- |
| [Trust and data flow](trust/trust-and-data-flow.md) | Show what is trusted, what is not and what leaves the computer. |
| [Running in CI](delivery/running-in-ci.md) | Explain the scheduled job and the tokens it is given. |
| [Release pipeline](delivery/release-pipeline.md) | Follow a version from a pull request to npm and to this site. |

## Decisions and verification

| Page | Purpose |
| --- | --- |
| [Architecture decisions](decisions/index.md) | Record what was decided, what follows from it and the evidence. |
| [Traceability matrix](verification/traceability-matrix.md) | Connect each use case and requirement with code and tests. |
| [Risks and limits](verification/risks-and-limits.md) | Name what can still surprise a careful user. |

## Properties that hold everywhere

- Nothing is written inside a project: no file, no hook, no Git setting.
- A graph is always the graph of one commit, and every answer names that commit.
- A graph with a finding of the secret scan is not published, also with `--force`.
- What comes from a project or a store is data. It never starts a program.
- No content reaches a model outside the computer unless the project names that model
  and a person agrees.
