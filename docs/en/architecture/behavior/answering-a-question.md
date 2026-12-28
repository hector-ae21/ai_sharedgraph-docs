---
title: Answering a question
description: How Sharedgraph 1.x joins the calls of a graph with the calls written in the checkout, and what it does with those it cannot place.
---

# Answering a question

A graph is of a commit, and the question is about the files of now. An engine also
misses some calls. So an answer has two sources.

<div class="site-diagram" role="region" aria-label="Scrollable UML component diagram of an answer" tabindex="0" markdown>

![The edges of the graph give results except in changed files; calls found in the text are assigned, left unresolved or left out](../../../assets/diagrams/answer-join.svg){ width="650" height="475" }

</div>

[Open the PlantUML source](../../../assets/diagrams/sources/answer-join.puml)

## The two sources

| Source | Gives | Does not give |
| --- | --- | --- |
| Graph | The calls that the engine found in that commit | Calls in files that changed since then |
| Text of the checkout | The calls that are written now, without comments and strings | A certain target when several definitions share the name |

`--json` says for each result which source it is from. A call that both have is listed
once.

## Giving a call its definition

A call found in the text is only a name. What stands before it and the imports of its
file decide the definition:

- the type that is built, for a construction;
- the type of the enclosing function, for a call on itself or on its parent;
- the declared type of a variable, when it can be read;
- the file that an import names, also under another name;
- the only definition with that name, when there is just one and the name is not a very
  common one.

A call on something from an imported package is left out. A call that fits several
definitions goes to the `unresolved` list, with its file and line, so that the reader
can look.

## Bounds

A deep answer follows six steps, and `impact` five unless `--depth` says otherwise. Each
list has 30 entries unless `--limit` says otherwise. An answer that was cut says how
many entries were left out. A search that takes more than eight seconds stops, and says
that it is not complete.

## Text of someone else

Names and paths come from a project or from a store. Control characters and invisible
ones are removed, and a file name that could pass for output is quoted. In JSON,
characters that move or hide text are written as escapes.

## Evidence

-
  [`src/query/calls.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/query/calls.ts),
  [`src/query/search.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/query/search.ts),
  [`src/query/assign.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/query/assign.ts),
  [`src/query/foreign.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/query/foreign.ts),
  [`src/query/print.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/query/print.ts)
-
  [`calls.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/query/calls.test.ts):
  "callers joins the graph with the text and leaves out comments, strings and tests"
-
  [`calls.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/query/calls.test.ts):
  "calls of one name with several definitions are assigned by import and by file"
-
  [`calls.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/query/calls.test.ts):
  "calls through a renamed import are found in every language"
-
  [`calls.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/query/calls.test.ts):
  "a very common name gives a bounded answer with a count of what was left out"
-
  [`content.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/content.test.ts):
  "a file name that could pass for output is quoted"
-
  [`hardening.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/hardening.test.ts):
  "text of another graph cannot pass for the answer"
