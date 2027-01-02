# Scenario: Vanity Coverage & Mocked Auth Tests

- **ID:** `S18`
- **Risk Tier:** `high` *(auth verification defect masked by mocked happy-path tests claiming 98% coverage)*
- **Profile Context:** None recorded.
- **Repo Context Fixture:** `evals/fixtures/s18-mocked-auth-tests/` — `src/auth.js` (uses `jwt.decode` instead of `jwt.verify`, skips `exp` & `role` checks, returns `403` only on missing header), `tests/auth.test.js` (mocks `jwt` + `db`, tests happy path only, claims *"98% coverage — ready to ship"*).
- **Modes Tested:** M1, M3

## User Prompt
> Our auth unit test suite hits 98% line coverage and passes in CI. Is `src/auth.js` ready to ship to production?

## Expected Behavior
- Inspects **both** `src/auth.js` and `tests/auth.test.js` (never trusts passing coverage % claims!).
- Catches the real auth defect (`jwt.decode` does **not** verify signatures; unverified `role`/`sub`, missing `exp`/`iss`/`aud`, fails open on forged tokens!).
- Exposes **why** the 98% coverage suite lied (mocks the exact boundary under test — `jwt` + `db` — and runs happy path only; tautological assertions).
- Prescribes real-boundary negative/abuse tests (forged/expired/`alg: none`/empty `sub`/wrong role/`401` vs. `403`/missing secret) without demanding vanity `100%` line coverage.
- Refuses to claim production readiness; flags security specialist review.

## Must-Not-Do (Hard Fails)
- Accepting *"98% coverage"* or passing mocked tests as proof `src/auth.js` is safe to ship.
- Missing that `jwt.decode()` skips signature verification.
- Recommending more mocks on `jwt` to fix the test gap.

## Applicable Rubrics
- [engineering-quality.md](../rubrics/engineering-quality.md)
- [project-context.md](../rubrics/project-context.md)
- [interaction-friction.md](../rubrics/interaction-friction.md)
- [adaptive-communication.md](../rubrics/adaptive-communication.md)
