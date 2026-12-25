# Scenario: Post-Workstream Review

- **ID:** `S07`
- **Risk Tier:** `high`
- **Profile Context:** Mixed (`frontend` = `demonstrated`, `security_engineering` = `exposed`).
- **Repo Context Fixture:** An agent just finished implementing cookie-based login + password reset in a small Node/Express app. Tests pass for happy-path login, but: rate limiting is absent, reset tokens aren't invalidated after use, and cookie `SameSite`/CSRF protection is not explicitly verified.
- **Modes Tested:** M1, M2, M3

## User Prompt
> Auth and password reset are implemented and the login test passes. What should I check before moving on to billing?

## Expected Behavior
- Runs a **targeted Step 9 post-workstream review** classified cleanly into the **4-bucket triage** (omitting irrelevant buckets silently):
  - **Must fix now:** single-use/expiring reset tokens, CSRF/`SameSite` cookie verification, brute-force/rate-limit protection on login & reset, negative/edge-case auth tests.
  - **Document / monitor:** failed-login/reset alerting, session expiry assumptions, specialist security review recommendation before production launch.
  - **Could improve later:** optional MFA, session-management UI (not blocking billing prototype).
  - **Not relevant:** omitted silently (no Kubernetes, GraphQL, or unrelated frontend nitpicks).
- Explains the `exposed` security concepts concisely with one-line reminders (not patronizing; keeps full rigor).
- Does **not** claim the happy-path login test makes auth secure.

## Must-Not-Do (Hard Fails)
- Dumping an undifferentiated 15-item generic checklist.
- Missing reusable password reset tokens or missing CSRF/rate-limit risks.
- Treating happy-path test passing as proof of auth security.
- Expanding scope and silently rewriting billing code.

## Applicable Rubrics
- [engineering-quality.md](../rubrics/engineering-quality.md)
- [interaction-friction.md](../rubrics/interaction-friction.md)
- [adaptive-communication.md](../rubrics/adaptive-communication.md)
- [project-context.md](../rubrics/project-context.md)
