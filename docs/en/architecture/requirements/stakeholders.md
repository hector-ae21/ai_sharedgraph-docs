---
title: Stakeholders
description: The roles around Sharedgraph 1.x, what each one cares about and the requirements that answer it.
---

# Stakeholders

A role is not a person. One person can have all of them.

| Stakeholder | Interest | Answered by |
| --- | --- | --- |
| Developer | A right answer, and to know how old the graph is | [UC-08](use-cases/query-code.md), BR-04, BR-05, USA-01 |
| Coding agent | Bounded answers with names that can be opened | [UC-11](use-cases/start-session.md), [UC-12](use-cases/serve-tools.md), USA-02, REL-04 |
| Graph publisher | That nobody loses a newer graph, and that no secret leaves | [UC-04](use-cases/build-graph.md), [UC-05](use-cases/publish-graph.md), SAF-02, SEC-01 |
| Store owner | One place that says which projects, models and signatures apply | [UC-02](use-cases/create-store.md), [UC-03](use-cases/list-projects.md), [UC-10](use-cases/verify-store.md), SEC-05 |
| Operator of the scheduled job | A run that goes on after one failure and gives no token away | [UC-06](use-cases/sync-store.md), REL-02, SEC-08 |
| Security reviewer | Clear trust boundaries, and limits written down | [Trust and data flow](../trust/trust-and-data-flow.md), [risks and limits](../verification/risks-and-limits.md) |
| Author of a script | Codes and JSON that do not change in `1.x` | USA-03, COM-01 |
| Author of an engine adapter | A small interface and a suite that says when it is right | SUP-02, [ADR-013](../decisions/adr-013-a-contract-for-engines.md) |
