---
title: Method
description: What is compared, which questions are asked, what is measured and how the runs are made.
---

# Method

## What is compared

1. An agent without a graph.
2. An agent with the graph and the commands of the engine.
3. An agent with `sharedgraph`.

## Types of question

| Type | Example | How the answer is checked |
| --- | --- | --- |
| Who calls what | Which functions call X? | Code review |
| Impact | What changes if the signature of X changes? | Code review |
| Route | How does X reach Y? | Code review |
| Locate | Where is the password validated? | File and line |
| Architecture | Which modules depend on X? | Real imports |
| Complete task | Fix a bug already solved in the history | The tests of that change |
| Where the graph should not help | Text, configuration, styles | File and line |

The last type is required. It shows when the graph is not worth using.

## What is measured

- Correctness (precision and recall), input, output and cache tokens, cost, turns,
  tool calls and time.
- Failed runs, counted apart and always published.
- The cost of building and updating a graph, and after how many questions that
  cost is paid back.
- Published size, download time and the time added when a session starts.
- What a team saves when one person builds the graph and the others download it.

## How the runs are made

- At least six public projects of different languages and sizes, three of them by
  other authors, each at a fixed commit. Private projects are not published.
- At least 30 questions. One third is not used to tune the tool and is measured
  only once for each version.
- Five repetitions of each combination, with at least two models. The median and
  the spread are reported, not only the mean.
- Random order, no personal configuration or agent memory, and the same version of
  Claude Code.
- Raw data, questions and program are public, so that anyone can repeat it.

Each version repeats the measurement.
