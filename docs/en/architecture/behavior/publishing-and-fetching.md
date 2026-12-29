---
title: Publishing and fetching
description: How graphs are laid out in a store, what happens when two people publish at once and what is checked on the way in.
---

# Publishing and fetching

## Layout

| Branch | Holds | Changes by |
| --- | --- | --- |
| `main` | `sharedgraph.yml`, a generated README and, optionally, the job | A new commit on top. Never forced |
| `graphs` | One commit without parent, with a folder for each project and branch | Replacing the commit, one folder at a time |

A store without `layout` has, instead of `graphs`, a branch `graph/<name>` for each graph, which
is replaced as a whole.

Sharedgraph writes with a bare repository in the home folder. It never makes a working
tree of the store. The [store repository](../../guides/store-repository.md) guide
describes the files.

## Whether to publish

<div class="site-diagram" role="region" aria-label="Scrollable UML activity diagram of publishing" tabindex="0" markdown>

![Scan, sign and read the store; stop at a newer format, the same commit or a newer one, and otherwise push with a lease](../../../assets/diagrams/publish-decision.svg){ width="906" height="793" }

</div>

[Open the PlantUML source](../../../assets/diagrams/sources/publish-decision.puml)

A graph in the store is newer when its commit descends from the commit of the bundle.
When the clone cannot tell, because it does not have that commit, the later commit date
wins.

| The store holds | What happens |
| --- | --- |
| Nothing | Published |
| A graph of an older or unrelated commit | Replaced |
| A graph of the same commit | Left, unless the store requires signatures and that graph has none |
| A graph of a newer commit | Left, and the output says so. `--force` replaces it |
| A damaged graph, or one of an old address | Replaced, with a warning |
| A graph of a newer format | Left, and the command fails. `--force` does not change that |

## Two publishers at once

<div class="site-diagram" role="region" aria-label="Scrollable UML sequence diagram of two publishers" tabindex="0" markdown>

![Two computers read the same revision; the push of the older commit is rejected and, after reading again, it leaves the newer graph](../../../assets/diagrams/publish-race.svg){ width="528" height="422" }

</div>

[Open the PlantUML source](../../../assets/diagrams/sources/publish-race.puml)

The push names the revision that was read. Git refuses it when the branch has moved, and
Sharedgraph reads and compares again. In the branch `graphs`, a push refused because another
graph was published is tried again, waiting longer each time, while the folder of this graph is
as expected. A graph that keeps changing fails with `store.conflict`. A push that the server
could not take is tried again the same way.

## The README of a store

In a store without `layout`, after a graph is published the table in the README is updated on
`main`, once for each run of `sync`. In a store with folders the README lists the projects and
changes only with `sharedgraph.yml`. The rest of this section is about the first case. That push is
not forced. When someone else was faster, it is made again on top of the new commit, at
most five times. A failure is a warning, because the graph is already there.

## What is checked on the way in

<div class="site-diagram" role="region" aria-label="Scrollable UML activity diagram of the checks of a fetched graph" tabindex="0" markdown>

![A branch is fetched within limits; names, signature, sizes, checksums and counts are checked before the folder is put in place](../../../assets/diagrams/fetch-checks.svg){ width="296" height="1088" }

</div>

[Open the PlantUML source](../../../assets/diagrams/sources/fetch-checks.puml)

The order matters. The signature is checked when only `meta.json` was read, so a graph
of someone who is not trusted is never expanded. A graph that fails a check is not put
in place, and the copy that was there keeps answering.

A transfer that goes over the
[size limits](../../guides/store-repository.md#how-it-is-read) is stopped, and nothing
of it is kept.

## Evidence

-
  [`src/sync/publish.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/publish.ts),
  [`src/storage/git-store.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/storage/git-store.ts),
  [`src/storage/remote.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/storage/remote.ts),
  [`src/storage/bundle.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/storage/bundle.ts)
-
  [`sync.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/sync.test.ts):
  "two publishers at once leave the newer graph"
-
  [`sync.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/sync.test.ts):
  "a commit unknown here is compared by its date"
-
  [`sync.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/sync.test.ts):
  "a corrupt graph is replaced and a newer format is kept"
-
  [`sync.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/sync.test.ts):
  "a README that cannot be updated is a warning"
-
  [`sync.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/sync.test.ts):
  "a broken graph leaves the local copy as it was"
-
  [`git-store.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/storage/git-store.test.ts):
  "symbolic links, executables and other names are refused"
-
  [`hardening.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/hardening.test.ts):
  "the signature is checked before anything of a graph is expanded"
-
  [`hardening.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/hardening.test.ts):
  "a store that sends too much is refused and nothing of it is kept"
