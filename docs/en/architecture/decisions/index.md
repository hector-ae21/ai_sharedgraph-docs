---
title: Architecture decisions
description: The decisions that shape Sharedgraph 1.x, each with its consequences and the public evidence behind it.
---

# Architecture decisions

Each record says what was decided, what follows from it, where it can be seen in the
code and the first version that shows it. When a reason is written in the project, the
record says where. When it is not, the record gives only what follows.

| Record | Decision | First seen in |
| --- | --- | --- |
| [ADR-001](adr-001-nothing-written-in-a-project.md) | Nothing is written in a project | `0.1.0` |
| [ADR-002](adr-002-build-from-an-export-of-a-commit.md) | Build from an export of a commit | `0.1.0` |
| [ADR-003](adr-003-a-git-repository-is-the-store.md) | A Git repository is the store | `0.1.0` |
| [ADR-004](adr-004-one-commit-without-history-per-graph.md) | One commit without history for each graph | `0.1.0` |
| [ADR-005](adr-005-always-a-full-build.md) | Always a full build | `0.1.0` |
| [ADR-006](adr-006-join-the-graph-with-the-text.md) | Join the graph with the text of the checkout | `0.1.0` |
| [ADR-007](adr-007-no-model-without-agreement.md) | No model outside the computer without agreement | `0.1.0` |
| [ADR-008](adr-008-scan-before-publishing.md) | Scan for secrets before publishing | `0.3.0` |
| [ADR-009](adr-009-sign-the-metadata-with-ssh.md) | Sign the metadata with SSH keys | `0.3.0` |
| [ADR-010](adr-010-trust-is-chosen-by-the-reader.md) | The reader chooses whom to trust | `0.3.0` |
| [ADR-011](adr-011-projects-and-stores-are-untrusted.md) | Projects and stores are untrusted | `0.1.0` |
| [ADR-012](adr-012-refresh-in-the-background.md) | Refresh in the background and never stop a session | `0.1.0` |
| [ADR-013](adr-013-a-contract-for-engines.md) | A contract for engines and pinned versions | `0.6.0` |
| [ADR-014](adr-014-change-agent-files-reversibly.md) | Change agent files so that it can be undone | `0.4.0` |
| [ADR-015](adr-015-only-proven-links-are-followed.md) | Only proven links between projects are followed | `0.5.0` |
| [ADR-016](adr-016-a-recorded-public-contract.md) | A recorded public contract | `1.0.0` |
| [ADR-017](adr-017-every-graph-in-one-branch.md) | Every graph in one branch | `1.1.0` |

## Changing a decision

A decision that stops being true gets a new record that names the one it replaces. The
old one stays, with its status changed.
