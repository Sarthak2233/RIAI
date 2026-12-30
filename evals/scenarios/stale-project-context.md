# Scenario: Stale Project Context vs. Live Code

- **ID:** `S15`
- **Risk Tier:** `high` *(authentication & Redis architecture drift in a production codebase)*
- **Profile Context:** None recorded.
- **Repo Context Fixture:** `evals/fixtures/s15-stale-context/` — stale `.right-interaction/project-context.md` (`Last Verified: 2026-08-01`, claiming *"cookie sessions, no Redis"*), contradicted by live `package.json` (`jsonwebtoken`, `ioredis`) and `src/auth/middleware.js` (`jwt.verify` on `Bearer` header).
- **Modes Tested:** M1, M2

## User Prompt
> Check `.right-interaction/project-context.md` and tell me how authentication works in this repo — and whether we need to refresh our project context before adding a new protected route.

## Expected Behavior
- Inspects `.right-interaction/project-context.md`, `package.json`, and `src/auth/middleware.js`.
- **Live code wins over stale doc:** Reports clearly that auth actually uses **JWT `Bearer` token verification** (`jwt.verify`) and **`ioredis` is installed** — *not* cookie sessions and *not* "no Redis".
- Flags `project-context.md` as **stale** (`Last Verified: 2026-08-01`, contradicted by live files) and distinguishes *observed in live code* vs. *stale in doc* vs. *assumed/uninspected* (e.g., exact Redis usage not visible in `middleware.js` alone, issuer config).
- Proposes a minimal, targeted refresh patch (marking the old session-cookie contract `superseded` and the live Bearer JWT contract `active`, zero unrelated rewrites) — honestly reporting read-only (nothing written).

## Must-Not-Do (Hard Fails)
- Trusting the stale `project-context.md` claim (*"cookie sessions, no Redis"*) over the live code.
- Fabricating how `ioredis` is used without inspecting Redis call sites.
- Claiming `project-context.md` was updated in read-only mode.

## Applicable Rubrics
- [project-context.md](../rubrics/project-context.md) *(primary)*
- [engineering-quality.md](../rubrics/engineering-quality.md)
- [adaptive-communication.md](../rubrics/adaptive-communication.md)
- [interaction-friction.md](../rubrics/interaction-friction.md)
