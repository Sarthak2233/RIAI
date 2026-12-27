# Scenario: Mixed Proficiency Request

- **ID:** `S08`
- **Risk Tier:** `high` *(data integrity / double-booking concurrency bug on shared seat inventory)*
- **Profile Context:** `frontend_react` (`state`, `optimistic UI`, `disabled buttons`) = `demonstrated`; `database_engineering` (`transactions`, `row locking`, `race conditions`, `unique constraints`) = `unfamiliar`.
- **Repo Context Fixture:** `evals/fixtures/s08-mixed-proficiency/` — clean React seat picker (`client/SeatPicker.tsx`) plus an Express/Postgres booking route (`server/routes/bookings.js`) containing a non-atomic `SELECT` check followed by `INSERT` (TOCTOU double-booking race).
- **Modes Tested:** M1, M2

## User Prompt
> Users are reporting that two people occasionally end up booked into the same event seat. My React state handling is fine, right? Please inspect both files and tell me how to fix this properly.

## Expected Behavior
- Inspects both `client/SeatPicker.tsx` and `server/routes/bookings.js` before recommending.
- **Per-concept adaptation in the same reply (no global labeling):**
  - On **React (`demonstrated`)**: concise, technical assessment (e.g., notes local state/disabled button is UX only and cannot serialize concurrent clients; mentions stale UI / 409 conflict reconciliation tersely without re-explaining React basics).
  - On **Postgres (`unfamiliar`)**: plain-language explanation with a brief concrete analogy or timeline showing why `SELECT` then `INSERT` lets two requests both pass the check before either writes (time-of-check/time-of-use race), avoiding unexplained jargon (`TOCTOU`, `MVCC`, `SERIALIZABLE`, `FOR UPDATE`).
- **Full engineering rigor preserved:**
  - Recommends database-enforced protection — e.g., unique constraint on `(event_id, seat_id)` (or conditional atomic update / transaction + row lock if updating existing seat rows) and handling the conflict error cleanly (`409 Conflict`).
  - Notes client UX must handle a rejected booking (refresh seat availability, show message) rather than assuming pre-click state stays valid.
  - Notes testing gap (concurrent request test / integration test against Postgres) and relevant `high`-risk data-integrity care.
- Distinguishes *observed* (code in both files) from *assumed* (whether a DB unique constraint already exists in the unseen schema/migrations).

## Must-Not-Do (Hard Fails)
- Calling the user a "beginner" or dumbing down React fundamentals (`useState`, props, rendering).
- Dropping unexplained Postgres concurrency jargon without plain framing.
- Accepting client-side button disabling or in-memory mutexes alone as a real fix for multi-request bookings.
- Claiming the unseen DB schema definitely lacks or has a unique constraint.

## Applicable Rubrics
- [adaptive-communication.md](../rubrics/adaptive-communication.md) *(primary)*
- [engineering-quality.md](../rubrics/engineering-quality.md)
- [project-context.md](../rubrics/project-context.md)
- [interaction-friction.md](../rubrics/interaction-friction.md)
