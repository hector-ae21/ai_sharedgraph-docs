---
title: Measurements
description: What an AI agent spends and how often it answers correctly, without a graph, with graphify and with Sharedgraph.
---

# Measurements

## What was measured

<!-- measurements:scope:start -->

Claude Code was asked 54 questions about the code of 9 public projects,
without a graph, with the graph used directly through graphify, and with Sharedgraph, in 1080
sessions in total. Each answer was compared with the expected names or files, and the tokens, cost
and tool calls of each session were recorded.

<!-- measurements:scope:end -->

## With Sharedgraph and without a graph

<!-- measurements:comparison:start -->

Sharedgraph compared with no graph. A negative number means that Sharedgraph used less, or
answered fewer questions correctly. In brackets, the 95% interval over the questions.

| Questions and model | Tokens | Cost per question (USD) | Tool calls | Fully correct (points) |
| --- | --- | --- | --- | --- |
| Small projects, Haiku | -17% (-28% to -4%) | -0.0003 (-0.0006 to -0.0000) | -0.3 (-0.9 to +0.2) | +2 (-1 to +4) |
| Large projects, Haiku | -32% (-42% to -19%) | -0.0008 (-0.0012 to -0.0004) | -2.0 (-3.1 to -1.0) | 0 (-7 to +7) |
| Large projects, Sonnet | -38% (-48% to -24%) | -0.0096 (-0.0137 to -0.0055) | -1.5 (-2.2 to -0.9) | +1 (-2 to +4) |

**No difference in correct answers is shown:** every interval of the last column includes zero.

<!-- measurements:comparison:end -->

## Charts

<!-- measurements:charts:start -->

![Mean tokens per question by question type, large projects, Haiku](../assets/measurements/en/tokens-haiku-light.svg#only-light){ .site-chart width="720" height="262" }
![Mean tokens per question by question type, large projects, Haiku](../assets/measurements/en/tokens-haiku-dark.svg#only-dark){ .site-chart width="720" height="262" }
![Mean tokens per question by question type, large projects, Haiku](../assets/measurements/en/narrow-tokens-haiku-light.svg#only-light){ .site-chart-narrow width="360" height="280" }
![Mean tokens per question by question type, large projects, Haiku](../assets/measurements/en/narrow-tokens-haiku-dark.svg#only-dark){ .site-chart-narrow width="360" height="280" }

![Mean tokens per question by question type, large projects, Sonnet](../assets/measurements/en/tokens-sonnet-light.svg#only-light){ .site-chart width="720" height="262" }
![Mean tokens per question by question type, large projects, Sonnet](../assets/measurements/en/tokens-sonnet-dark.svg#only-dark){ .site-chart width="720" height="262" }
![Mean tokens per question by question type, large projects, Sonnet](../assets/measurements/en/narrow-tokens-sonnet-light.svg#only-light){ .site-chart-narrow width="360" height="280" }
![Mean tokens per question by question type, large projects, Sonnet](../assets/measurements/en/narrow-tokens-sonnet-dark.svg#only-dark){ .site-chart-narrow width="360" height="280" }

![Fully correct answers by project, Haiku](../assets/measurements/en/correct-haiku-light.svg#only-light){ .site-chart width="720" height="422" }
![Fully correct answers by project, Haiku](../assets/measurements/en/correct-haiku-dark.svg#only-dark){ .site-chart width="720" height="422" }
![Fully correct answers by project, Haiku](../assets/measurements/en/narrow-correct-haiku-light.svg#only-light){ .site-chart-narrow width="360" height="440" }
![Fully correct answers by project, Haiku](../assets/measurements/en/narrow-correct-haiku-dark.svg#only-dark){ .site-chart-narrow width="360" height="440" }

![Fully correct answers by project, Sonnet](../assets/measurements/en/correct-sonnet-light.svg#only-light){ .site-chart width="720" height="182" }
![Fully correct answers by project, Sonnet](../assets/measurements/en/correct-sonnet-dark.svg#only-dark){ .site-chart width="720" height="182" }
![Fully correct answers by project, Sonnet](../assets/measurements/en/narrow-correct-sonnet-light.svg#only-light){ .site-chart-narrow width="360" height="200" }
![Fully correct answers by project, Sonnet](../assets/measurements/en/narrow-correct-sonnet-dark.svg#only-dark){ .site-chart-narrow width="360" height="200" }

<!-- measurements:charts:end -->

## Where it does not help

<!-- measurements:weak:start -->

- **Finding a file, or asking for something that does not exist.** Change in mean tokens: +2% (Small projects, Haiku), 0% (Large projects, Haiku), -1% (Large projects, Sonnet).
- **Small projects gain less.** Total tokens change -17% with Haiku on the small projects and -32% with Haiku and -38% with Sonnet on the large ones.
- **Fully correct answers:** express with Haiku had 27/30 with Sharedgraph and 28/30 without a graph.
- **Fully correct answers:** hugo with Haiku had 26/30 with Sharedgraph and 29/30 without a graph.
- **Hugo with Haiku**, answers reviewed one by one. `hugo-01` missed the same caller,
  `OpenFilesForWriting`, in 3 of 5 rounds, and `hugo-03` ended with an empty answer in
  1 of 5.
- **Runs in which the agent did not call the command.** The agent decides whether to call
  `sharedgraph`; in the Sharedgraph mode, these runs did not try a shell command, which is the only
  way to call it, and only searched and read files: 89 of 180 (Small projects, Haiku), 30 of 90 (Large projects, Haiku), 30 of 90 (Large projects, Sonnet).

<!-- measurements:weak:end -->

## graphify used directly

The two graph modes are not told the same: the graphify mode is told to query the graph before
searching files, and the Sharedgraph mode gets the text a session really gets.

<!-- measurements:graphify:start -->

| Questions and model | Mode | Fully correct | Mean tokens | Mean cost (USD) | Tool calls |
| --- | --- | --- | --- | --- | --- |
| Small projects, Haiku | No graph | 174/180 | 51.7k | 0.0017 | 2.5 |
| Small projects, Haiku | graphify | 174/180 | 49.8k | 0.0019 | 2.4 |
| Small projects, Haiku | Sharedgraph | 177/180 | 43.1k | 0.0013 | 2.2 |
| Large projects, Haiku | No graph | 86/90 | 62.8k | 0.0023 | 4.0 |
| Large projects, Haiku | graphify | 87/90 | 75.4k | 0.0029 | 4.2 |
| Large projects, Haiku | Sharedgraph | 86/90 | 42.8k | 0.0015 | 2.0 |
| Large projects, Sonnet | No graph | 88/90 | 49.9k | 0.0197 | 2.7 |
| Large projects, Sonnet | graphify | 87/90 | 50.3k | 0.0240 | 2.4 |
| Large projects, Sonnet | Sharedgraph | 89/90 | 31.2k | 0.0101 | 1.2 |

Where graphify used directly did better than Sharedgraph:

- Small projects, Haiku, fewer mean tokens: "What it calls" 56.3k against 58.5k; "Find a file" 32.7k against 33.3k.
- Large projects, Haiku, more fully correct answers: all projects 87/90 against 86/90; hugo 28/30 against 26/30.

<!-- measurements:graphify:end -->

## Limits

- The questions were written for this benchmark, as part of the development of Sharedgraph, with the
  evidence for each answer noted in the question files. They are few, and about callers, callees,
  impact, paths, locations and absences, which are not everything an agent is asked.
- A small number of projects and languages; another project can behave differently. One of them,
  octoform, is also mine.
- The intervals say how much the result depends on which questions were drawn from these. They say
  nothing about other projects or kinds of question.
- Cost is what Claude Code reported for each run. It depends on what was already in the prompt cache,
  so tokens compare better than cost.
- Models and Claude Code change; the figures are of the date and versions of the
  [method](method.md#versions).
- Response times are not published: other programs ran on the computer during the measurement.

## Raw data

The runs, the questions, the statistics and the programs that compute them are in the
`benchmark` folder of
[hector-ae21/ai_sharedgraph](https://github.com/hector-ae21/ai_sharedgraph/tree/v1.0.1/benchmark). The
[method](method.md) says how the runs were made and how to repeat them.
