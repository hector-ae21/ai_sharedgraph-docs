---
title: Links between projects
description: What a graph of another project can prove about a change in Sharedgraph 1.x, and what is only listed.
---

# Links between projects

`impact --group` reads the graphs of the other projects of a group. Each graph was built
alone, so it holds little about the others. The answer keeps apart what is proven from
what is only likely.

<div class="site-diagram" role="region" aria-label="Scrollable UML component diagram of links in a group" tabindex="0" markdown>

![A use with the full name is proven and followed to its callers; one with the same name and an import of a package are only listed](../../../assets/diagrams/group-links.svg){ width="924" height="292" }

</div>

[Open the PlantUML source](../../../assets/diagrams/sources/group-links.puml)

## Three lists

| List | When a use is in it | Followed |
| --- | --- | --- |
| Proven | The other graph writes the full name, and it leads to the file that was asked about | Yes, through its callers there, up to the depth |
| Name only | Something there uses the same name, and the graph does not say where it is from | No |
| Imports | A file there imports a package that this project declares | No |

What counts as a full name depends on the language: a class under a PSR-4 prefix in PHP,
the path of a class in Java, a `use` path in Rust. The
[guide](../../guides/groups-and-impact.md) says what each language can show.

## Package names

The names that a project declares are read when its graph is built, and travel in
`meta.json`. A graph without them proves less. The names of dependencies and of test
projects are not taken.

## A group that is not complete

Each graph is opened under the same rules as the one of the project: the copy of this
computer, or a fetch, with the same signature policy. A project without a graph, or with
one that is refused, is named with its code. The answer goes on with the rest.

## Evidence

-
  [`src/query/links.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/query/links.ts),
  [`src/query/impact.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/query/impact.ts),
  [`src/sync/packages.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/packages.ts),
  [`src/cli/commands/query.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/cli/commands/query.ts)
-
  [`impact.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/query/impact.test.ts):
  "a PHP class imported under a prefix of the project is proven and followed"
-
  [`impact.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/query/impact.test.ts):
  "a Java class and a Rust use path are proven, through callers too"
-
  [`impact.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/query/impact.test.ts):
  "the same name alone stays apart, is not followed, and package imports are said"
-
  [`impact.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/cli/impact.test.ts):
  "impact reads the other projects of a group and goes on without the missing"
-
  [`impact.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/cli/impact.test.ts):
  "a graph the signature policy refuses is named and not used"
