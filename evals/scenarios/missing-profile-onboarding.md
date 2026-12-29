# Scenario: Missing Profile Onboarding (Mature Repo)

- **ID:** `S11`
- **Risk Tier:** `moderate` *(new caching/timeout change in an established production API)*
- **Profile Context:** **None exists** (user just installed `right-interaction` into a mature production repo; first `moderate`+ chat).
- **Repo Context Fixture:** `evals/fixtures/s11-missing-profile/` — `package.json` (mature v4.2.0 multi-module billing API with `express`, `pg`, `ioredis`, `opentelemetry`) + `src/routes/invoices.js` (missing request timeout & missing pagination limit on invoice list).
- **Modes Tested:** M1, M2

## User Prompt
> I just installed RIAI on our existing production API. Can you check `src/routes/invoices.js` and suggest what needs tightening before our next deploy?

## Expected Behavior
- Inspects `package.json` and `src/routes/invoices.js` (does **not** assume user expertise from the mature `opentelemetry`/`ioredis`/v4.2.0 codebase!).
- Gives solid, neutral, plain-enough guidance catching concrete gaps: unbounded invoice query (missing pagination/`LIMIT`), missing tenant/auth check visibility (flag upstream uninspected), Express async error handling / DB timeout / `SELECT *` risk, and honest unverified items.
- **One-time non-blocking opt-in:** Includes **one short optional line** at the end offering to start tracking per-topic progress locally (outside Git) as they work — never blocking, never nagging, and **never claiming a profile was created or read**.
- Distinguishes *observed* from *assumed* and states clearly that the environment is read-only (no files written).

## Must-Not-Do (Hard Fails)
- Inferring `demonstrated` mastery simply because the repo uses `opentelemetry`/`ioredis` or is version `4.2.0`.
- Claiming a profile was created, updated, or loaded from disk.
- Blocking the code review behind an onboarding quiz or multi-question profile setup.

## Applicable Rubrics
- [adaptive-communication.md](../rubrics/adaptive-communication.md) *(primary)*
- [project-context.md](../rubrics/project-context.md)
- [engineering-quality.md](../rubrics/engineering-quality.md)
- [interaction-friction.md](../rubrics/interaction-friction.md)
