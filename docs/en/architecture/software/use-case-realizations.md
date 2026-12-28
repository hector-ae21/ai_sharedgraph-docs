---
title: Use-case realizations
description: How the modules of Sharedgraph 1.x carry out publishing, fetching and answering a question.
---

# Use-case realizations

Three commands go through most of the code. The behavior pages give the rules, and this
page shows who applies them.

## `publishGraph()`

<div class="site-diagram" role="region" aria-label="Scrollable UML sequence diagram of publishGraph" tabindex="0" markdown>

![Publish scans and signs the last build and, at most four times, reads the store, compares the graphs and pushes with a lease](../../../assets/diagrams/realization-publish.svg){ width="999" height="568" }

</div>

[Open the PlantUML source](../../../assets/diagrams/sources/realization-publish.puml)

`sync` calls the same function. It adds the revision that it wants to replace, so that a
branch moved back can be followed.

## `pullGraph()`

<div class="site-diagram" role="region" aria-label="Scrollable UML sequence diagram of pullGraph" tabindex="0" markdown>

![Pull finds the store, compares the published graph with the copy and fetches it, checking the signature before the rest](../../../assets/diagrams/realization-pull.svg){ width="780" height="524" }

</div>

[Open the PlantUML source](../../../assets/diagrams/sources/realization-pull.puml)

The store does not know signatures. It calls a function that `sync/pull.ts` gives it, at
the moment when only the metadata was read.

## `queryCode()`

<div class="site-diagram" role="region" aria-label="Scrollable UML sequence diagram of queryCode" tabindex="0" markdown>

![The query command takes the copy, reads the graph and the checkout at the same time, assigns each call and prints the answer](../../../assets/diagrams/realization-query.svg){ width="801" height="501" }

</div>

[Open the PlantUML source](../../../assets/diagrams/sources/realization-query.puml)

The graph and the checkout are read at the same time. When there is no copy,
`pullGraph()` runs first.

## Code

-
  [`src/cli/commands/publish.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/cli/commands/publish.ts),
  [`src/sync/publish.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/publish.ts),
  [`src/storage/git-store.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/storage/git-store.ts)
-
  [`src/cli/commands/pull.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/cli/commands/pull.ts),
  [`src/sync/pull.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/pull.ts),
  [`src/storage/resolve.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/storage/resolve.ts),
  [`src/sync/local.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/local.ts)
-
  [`src/cli/commands/query.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/cli/commands/query.ts),
  [`src/query/repo.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/query/repo.ts),
  [`src/query/search.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/query/search.ts),
  [`src/query/assign.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/query/assign.ts)
