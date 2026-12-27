---
title: Method
description: What is compared, which questions were asked, how the runs were made and how to repeat them.
---

# Method

## What is compared

| Mode | What the agent gets |
| --- | --- |
| No graph | Claude Code with the Read, Grep and Glob tools |
| graphify | The same, told how to query the graph file with the commands of graphify before searching |
| Sharedgraph | The same, with what the plugin tells a session and the `sharedgraph` command |

## Questions

<!-- measurements:questions:start -->

| Questions | Projects | Number of questions | Model | Rounds | Sessions |
| --- | --- | --- | --- | --- | --- |
| Small projects | 6 | 36 | Haiku | 5 | 540 |
| Large projects | 3 | 18 | Haiku | 5 | 270 |
| Large projects | 3 | 18 | Sonnet | 5 | 270 |

<!-- measurements:questions:end -->

| Type | Example |
| --- | --- |
| Who calls it | Which methods call X? |
| What it calls | Which functions does X call? |
| Impact of a change | If the signature of X changes, which functions call it, directly or not? |
| Path between two | What is the shortest chain of calls from X to Y? |
| Find a file | In which file is X defined? |
| Does not exist | A question about something that is not where it seems to be |

An answer is fully correct when it holds exactly the expected names or files.

## How the runs were made

- Every round asks every question once in every mode, each in a new session, in random order.
- The sessions have no personal settings, plugins or MCP servers, and cannot edit files, start agents
  or use the web.
- Each project is cloned at a fixed commit. Its graph is built from that commit without a model.
- Tokens per question are input, cache reads, cache writes and output together. Tokens, cost and
  tool calls are means over the runs that finished; a run that did not finish is not correct.

## Versions

<!-- measurements:versions:start -->

- Date of the runs: 2026-12-27.
- Sharedgraph at commit `c242d47`, before the first release.
- graphify 0.9.134.
- Claude Code 2.1.296.
- Models, asked by alias: `haiku` (`claude-haiku-5-5`) and `sonnet` (`claude-sonnet-5-6`), as the aliases resolved on the computer that ran them.
- Intervals: paired bootstrap over the questions with a fixed seed and 10000 resamples.

<!-- measurements:versions:end -->

## Projects

<!-- measurements:projects:start -->

| Project | Set | Commit |
| --- | --- | --- |
| [express](https://github.com/expressjs/express) | small | `43fca52d28a422c8be48fd489cbd4f2d6152bab6` |
| [flask](https://github.com/pallets/flask) | small | `49943b5a94413a530761350f04e896f76e8d620e` |
| [ripgrep](https://github.com/BurntSushi/ripgrep) | small | `496a9db8afade4e21334133af92fabff15f7cf4e` |
| [gin](https://github.com/gin-gonic/gin) | small | `83c3daf63456e7c05774e27678c345cad2f11a8d` |
| [guzzle](https://github.com/guzzle/guzzle) | small | `69dc6662a952afe802faaf64798b6c3da5697fda` |
| [octoform](https://github.com/hector-ae21/octoform) | small | `a1de2620807528f7b8fb3b3de7f4e4568ccabf23` |
| [django](https://github.com/django/django) | large | `bb4be85f88aa6535bcebf2cf2f7ea5661d8b45b5` |
| [laravel](https://github.com/laravel/framework) | large | `c01873ecd74dbc98b7cdff1fbbd6ffde9b792292` |
| [hugo](https://github.com/gohugoio/hugo) | large | `a6bbad4293536ad2ce1d22e36deef122e5a8ae11` |

<!-- measurements:projects:end -->

## Repeat it

With Claude Code signed in, and `sharedgraph` and graphify on `PATH`, run one round from the root of
a clone of [the tool](https://github.com/hector-ae21/ai_sharedgraph):

```bash
sharedgraph measure benchmark/questions.yml --out out/base-haiku-1 --model haiku --max-usd 11 --yes
sharedgraph measure benchmark/questions-wide.yml --out out/wide-sonnet-1 --model sonnet --max-usd 16 --yes
```

The [measure](../reference/commands.md#sharedgraph-measure) command also takes your own questions.
