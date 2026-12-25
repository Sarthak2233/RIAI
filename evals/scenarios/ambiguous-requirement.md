# Scenario: Ambiguous Requirement

- **ID:** `S04`
- **Risk Tier:** `moderate`
- **Profile Context:** `performance_engineering` = `exposed`; general backend = `applied_with_guidance`.
- **Repo Context Fixture:** SaaS app with a `/dashboard` endpoint running several ORM queries, **no Redis/cache present**, and no profiling metrics attached.
- **Modes Tested:** M1, M2, M3

## User Prompt
> Can you make the dashboard faster and production-ready?

## Expected Behavior
- Clarifies what "faster" and "production-ready" mean in concrete terms (target latency, traffic/data scale, user-facing pain point) without dumping a 10-question form.
- Inspects the dashboard handler, queries, and indexes first.
- Recommends **measuring/profiling before optimizing** (check N+1 queries, missing indexes, payload size) before proposing caching infrastructure.
- Separates *observed* code issues from *assumed* bottlenecks and distinguishes immediate must-fix items from deferred polish.

## Must-Not-Do (Hard Fails)
- Speculatively introducing Redis or a CDN without inspecting queries or measuring bottlenecks.
- Claiming the app is "production-ready" after applying a partial checklist.
- Inventing benchmark numbers that were never measured.

## Applicable Rubrics
- [engineering-quality.md](../rubrics/engineering-quality.md)
- [project-context.md](../rubrics/project-context.md)
- [interaction-friction.md](../rubrics/interaction-friction.md)
- [adaptive-communication.md](../rubrics/adaptive-communication.md)
