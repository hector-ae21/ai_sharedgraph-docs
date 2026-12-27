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
| Small projects, Haiku | -17% (-29% to -4%) | -0.0004 (-0.0008 to -0.0001) | -0.6 (-1.3 to -0.1) | +1 (0 to +3) |
| Large projects, Haiku | -26% (-35% to -14%) | -0.0007 (-0.0012 to -0.0004) | -1.7 (-2.8 to -0.8) | -1 (-4 to +2) |
| Large projects, Sonnet | -36% (-45% to -24%) | -0.0089 (-0.0148 to -0.0031) | -1.5 (-2.3 to -0.8) | +4 (0 to +11) |

**No difference in correct answers is shown:** every interval of the last column includes zero.

<!-- measurements:comparison:end -->

## Charts

<!-- measurements:charts:start -->

![Mean tokens per question by question type, large projects, Haiku](../assets/measurements/en/tokens-haiku-light.svg#only-light){ .site-chart }
![Mean tokens per question by question type, large projects, Haiku](../assets/measurements/en/tokens-haiku-dark.svg#only-dark){ .site-chart }
![Mean tokens per question by question type, large projects, Haiku](../assets/measurements/en/narrow-tokens-haiku-light.svg#only-light){ .site-chart-narrow }
![Mean tokens per question by question type, large projects, Haiku](../assets/measurements/en/narrow-tokens-haiku-dark.svg#only-dark){ .site-chart-narrow }

![Mean tokens per question by question type, large projects, Sonnet](../assets/measurements/en/tokens-sonnet-light.svg#only-light){ .site-chart }
![Mean tokens per question by question type, large projects, Sonnet](../assets/measurements/en/tokens-sonnet-dark.svg#only-dark){ .site-chart }
![Mean tokens per question by question type, large projects, Sonnet](../assets/measurements/en/narrow-tokens-sonnet-light.svg#only-light){ .site-chart-narrow }
![Mean tokens per question by question type, large projects, Sonnet](../assets/measurements/en/narrow-tokens-sonnet-dark.svg#only-dark){ .site-chart-narrow }

![Fully correct answers by project, Haiku](../assets/measurements/en/correct-haiku-light.svg#only-light){ .site-chart }
![Fully correct answers by project, Haiku](../assets/measurements/en/correct-haiku-dark.svg#only-dark){ .site-chart }
![Fully correct answers by project, Haiku](../assets/measurements/en/narrow-correct-haiku-light.svg#only-light){ .site-chart-narrow }
![Fully correct answers by project, Haiku](../assets/measurements/en/narrow-correct-haiku-dark.svg#only-dark){ .site-chart-narrow }

![Fully correct answers by project, Sonnet](../assets/measurements/en/correct-sonnet-light.svg#only-light){ .site-chart }
![Fully correct answers by project, Sonnet](../assets/measurements/en/correct-sonnet-dark.svg#only-dark){ .site-chart }
![Fully correct answers by project, Sonnet](../assets/measurements/en/narrow-correct-sonnet-light.svg#only-light){ .site-chart-narrow }
![Fully correct answers by project, Sonnet](../assets/measurements/en/narrow-correct-sonnet-dark.svg#only-dark){ .site-chart-narrow }

<!-- measurements:charts:end -->

## Where it does not help

<!-- measurements:weak:start -->

- **Finding a file, or asking for something that does not exist.** Change in mean tokens: +5% (Small projects, Haiku), +5% (Large projects, Haiku), +1% (Large projects, Sonnet).
- **Small projects gain less.** Total tokens change -17% with Haiku on the small projects and -26% with Haiku and -36% with Sonnet on the large ones.
- **Other question types with no saving in mean tokens:** "Who calls it" +1% (Small projects, Haiku), "What it calls" +6% (Small projects, Haiku).
- **Fully correct answers:** hugo with Haiku had 27/30 with Sharedgraph and 29/30 without a graph.
- **Hugo with Haiku**, answers read by hand. `hugo-03` asks for the callers inside one package;
  the graph also lists callers outside it, and in 2 of 5 rounds the model did not discard
  them. `hugo-01` missed one caller in 1 of 5 rounds.
- **Runs in which the agent did not call the command.** The agent decides whether to call
  `sharedgraph`; in the Sharedgraph mode, these runs did not try a shell command, which is the only
  way to call it, and only searched and read files: 111 of 180 (Small projects, Haiku), 31 of 90 (Large projects, Haiku), 30 of 90 (Large projects, Sonnet).

<!-- measurements:weak:end -->

## graphify used directly

The two graph modes are not told the same: the graphify mode is told to query the graph before
searching files, and the Sharedgraph mode gets the text a session really gets.

<!-- measurements:graphify:start -->

| Questions and model | Mode | Fully correct | Mean tokens | Mean cost (USD) | Tool calls |
| --- | --- | --- | --- | --- | --- |
| Small projects, Haiku | No graph | 175/180 | 79.6k | 0.0020 | 2.7 |
| Small projects, Haiku | graphify | 171/180 | 73.2k | 0.0022 | 2.3 |
| Small projects, Haiku | Sharedgraph | 177/180 | 66.1k | 0.0016 | 2.1 |
| Large projects, Haiku | No graph | 88/90 | 92.1k | 0.0026 | 3.9 |
| Large projects, Haiku | graphify | 90/90 | 96.5k | 0.0027 | 3.6 |
| Large projects, Haiku | Sharedgraph | 87/90 | 68.6k | 0.0018 | 2.2 |
| Large projects, Sonnet | No graph | 84/90 | 77.3k | 0.0243 | 2.8 |
| Large projects, Sonnet | graphify | 87/90 | 76.8k | 0.0271 | 2.6 |
| Large projects, Sonnet | Sharedgraph | 88/90 | 49.8k | 0.0154 | 1.3 |

Where graphify used directly did better than Sharedgraph:

- Small projects, Haiku, fewer mean tokens: "Who calls it" 74.5k against 74.7k; "What it calls" 81.3k against 91.0k; "Find a file" 49.4k against 52.2k.
- Large projects, Haiku, more fully correct answers: all projects 90/90 against 87/90; hugo 30/30 against 27/30.
- Large projects, Haiku, fewer mean tokens: "Does not exist" 50.3k against 51.4k.
- Large projects, Sonnet, fewer mean tokens: "Find a file" 50.1k against 52.6k.

<!-- measurements:graphify:end -->

## Limits

- The questions were written for this benchmark, by the authors of the tool, with the evidence for
  each answer noted in the question files. They are few, and about callers, callees, impact, paths,
  locations and absences, which are not everything an agent is asked.
- A small number of projects and languages; another project can behave differently. One of them,
  octoform, is by the same author as the tool.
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
[hector-ae21/ai_sharedgraph](https://github.com/hector-ae21/ai_sharedgraph/tree/v0.1.0/benchmark). The
[method](method.md) says how the runs were made and how to repeat them.
