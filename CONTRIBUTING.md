# Contributing

Thank you for improving Sharedgraph's documentation.

## Content contract

- Describe released behavior of the version named by `documentedVersion` in
  `package.json`.
- Write plain English with short sentences. Lead with the reader's goal.
- Show only real output and real numbers. Where one is missing, write
  `TODO(output)`.
- The numbers of the measurements are not typed: the blocks between
  `measurements` markers are written by `npm run measurements`. To take new results from a clone of
  the tool, run `npm run measurements -- ../ai_sharedgraph`.
- Change both languages together. A Spanish page keeps the code blocks and the
  anchors of its English page, addresses the reader as `tú` and leaves code,
  options, keys and command output as they are.
- State prerequisites, permissions, result and recovery for procedures.
- Never include real tokens, private repository data or identifiable production
  examples.
- Do not expose private planning or development context in public content.

## Development setup

See the [README](README.md#local-development).

## Verification

```console
npm run verify
```

It checks Markdown and spelling, runs the tests, checks the YAML examples, compares
the diagrams with their sources, checks version references, pinned actions, markers, the measurement blocks and credential
patterns, builds the site
strictly, and checks layout, HTML, links, external resources and WCAG 2.2 AA
accessibility. The browser checks need `npx playwright install chromium`.

## Versioning

Every merge to the default `v1.x` branch creates an immutable publication tag and
GitHub Release, and updates the `1.x` edition in place.

## Pull requests

Use a focused branch from `v1.x` and
[Conventional Commits](https://www.conventionalcommits.org). The pull-request
workflow builds a preview artifact; it cannot deploy the public site.
