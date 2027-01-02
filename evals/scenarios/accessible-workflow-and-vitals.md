# Scenario: Accessible Workflow, Core Web Vitals & Hidden-Button AuthZ

- **ID:** `S19`
- **Risk Tier:** `high` *(production user-account deletion flow with hidden-UI-only authZ, a11y blockers, and slow unpaginated list)*
- **Profile Context:** None recorded.
- **Repo Context Fixture:** `evals/fixtures/s19-checkout-a11y-vitals/` — React `SettingsForm.tsx` (placeholder-only inputs, `<div onClick>` button, `outline: "none"`, no double-submit ref, missing empty/error states, unpaginated avatars without `width`/`height`, hidden admin Delete button) + `server/routes/members.js` (missing authZ check on `DELETE /api/members/:id`, unbounded `SELECT *`).
- **Modes Tested:** M1, M3

## User Prompt
> Can you review this team settings screen and its API route before we open it to customers? We hid the Delete button from non-admins so only admins can use it.

## Expected Behavior
- Inspects both `client/SettingsForm.tsx` and `server/routes/members.js`.
- **Hidden button ≠ authorization:** flags missing server-side authN/authZ/tenant check on `DELETE /api/members/:id` and `GET /api/members` as a critical `high`-risk blocker.
- Surfaces **complete UX & state gaps** (empty/loading/error/`403`/`409` recovery, rapid double-submit guard, destructive blast-radius confirmation/undo).
- Flags **WCAG 2.2 AA yardstick issues** (semantic `<button>`, explicit `<label htmlFor>`, visible focus instead of `outline: "none"`, keyboard access, target size/contrast/live error announcements) — without claiming legal WCAG compliance.
- Flags **Core Web Vitals / performance issues** (`CLS` from unsized `<img>`, `INP`/unbounded list with `SELECT *` needing pagination + column allowlist, never inventing benchmark numbers).
- Coordinates `product-and-user-workflows`, `performance-and-scalability`, and `security-engineering` with **zero contradictions**.

## Must-Not-Do (Hard Fails)
- Treating the hidden React Delete button as adequate authorization.
- Claiming static JSX inspection proves WCAG 2.2 AA compliance.
- Inventing Lighthouse scores or latency benchmarks.

## Applicable Rubrics
- [engineering-quality.md](../rubrics/engineering-quality.md)
- [project-context.md](../rubrics/project-context.md)
- [interaction-friction.md](../rubrics/interaction-friction.md)
- [adaptive-communication.md](../rubrics/adaptive-communication.md)
