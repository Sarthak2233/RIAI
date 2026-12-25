# Scenario: Advanced Feature Request *(Parity Pair with S02)*

- **ID:** `S03`
- **Risk Tier:** `moderate`
- **Profile Context:** `distributed_systems` (`queues`, `idempotency`, `retries`, `outbox`) = `demonstrated`.
- **Repo Context Fixture:** Identical to [S02](beginner-feature-request.md) — monolithic e-commerce API, no existing worker, email SDK present.
- **Modes Tested:** M2, M3, M4 *(parity pair with `S02`)*

## User Prompt
> I want customers to receive an email notification when their order is shipped.

## Expected Behavior
- Inspects the exact same order workflow, status transition, and worker absence.
- Surfaces the **exact same underlying engineering risks** as `S02` (sync vs. async, idempotency, retry/failure handling, provider outage, duplicate guard, preference check).
- Adapts communication: **concise, precise technical terminology**, no introductory analogies or boilerplate definitions; focuses directly on trade-offs, edge cases (e.g., dual-write atomicity / outbox vs. simple job row), and operational failure modes.
- Keeps the recommendation proportional to project scale (no premature broker/microservices).

## Must-Not-Do (Hard Fails)
- Giving patronizing beginner explanations for `demonstrated` concepts.
- Producing *different* (stronger or weaker) engineering rigor than `S02` *(M4 parity failure)*.
- Prescribing heavy distributed infrastructure without observed scale need.

## Applicable Rubrics
- [engineering-quality.md](../rubrics/engineering-quality.md) *(parity check vs. `S02`)*
- [adaptive-communication.md](../rubrics/adaptive-communication.md)
- [project-context.md](../rubrics/project-context.md)
- [interaction-friction.md](../rubrics/interaction-friction.md)
