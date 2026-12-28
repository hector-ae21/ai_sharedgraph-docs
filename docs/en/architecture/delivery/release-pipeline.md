---
title: Release pipeline
description: How a version of Sharedgraph goes from a pull request to npm, and how this site is published.
---

# Release pipeline

## The package

<div class="site-diagram" role="region" aria-label="Scrollable UML component diagram of the release pipeline" tabindex="0" markdown>

![A pull request runs ci.yml; after the merge a tag is made, and release.yml validates, builds and publishes to npm and GitHub](../../../assets/diagrams/release-pipeline.svg){ width="701" height="674" }

</div>

[Open the PlantUML source](../../../assets/diagrams/sources/release-pipeline.puml)

| Stage | Checks |
| --- | --- |
| Pull request | The whole suite on Linux and Windows with Node.js 24 and 26, and on macOS with 24; a floor for the coverage; the tests with Git 2.38.0 |
| Push to a version branch | The version, the changelog and the manifests agree. Then the tag is created |
| Validate | The tag is on a version branch, matches the package, and npm does not have that version from another commit |
| Build | The package is compiled in a job that cannot publish |
| Publish | The package has every file it needs. npm gets it through OIDC, with provenance, and no npm token is stored |

A tag that has no GitHub Release is an unfinished release, and the next push starts it
again. The release has the notes of the changelog, the JSON schemas and their checksums.

## Other checks

- `verify` ends with a check that no tracked file changed.
- Dependencies are reviewed in each pull request, and CodeQL also runs every week.
-
  [`test/contract/contract.json`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/contract/contract.json)
  is compared with the code. See
  [ADR-016](../decisions/adr-016-a-recorded-public-contract.md).
- The package is installed and started from its archive, and the MCP server is tried
  with the MCP Inspector.

## This site

<div class="site-diagram" role="region" aria-label="Scrollable UML component diagram of the site pipeline" tabindex="0" markdown>

![A pull request runs the checks; after the merge the site is built, tagged, published on GitHub Pages and checked](../../../assets/diagrams/documentation-release-pipeline.svg){ width="335" height="738" }

</div>

[Open the PlantUML source](../../../assets/diagrams/sources/documentation-release-pipeline.puml)

The site has a repository of its own. Each merge gives a tag that does not change and
updates the edition `1.x`. The published pages are checked after they are deployed.

## Evidence

-
  [`.github/workflows/ci.yml`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/.github/workflows/ci.yml),
  [`.github/workflows/release.yml`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/.github/workflows/release.yml),
  [`.github/workflows/security.yml`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/.github/workflows/security.yml)
-
  [`scripts/release-metadata.mjs`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/scripts/release-metadata.mjs),
  [`scripts/verify-package.mjs`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/scripts/verify-package.mjs),
  [`scripts/verify-inspector.mjs`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/scripts/verify-inspector.mjs),
  [`scripts/coverage-floor.json`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/scripts/coverage-floor.json)
-
  [`publish.yml`](https://github.com/hector-ae21/ai_sharedgraph-docs/blob/v1.x/.github/workflows/publish.yml)
  of this site
