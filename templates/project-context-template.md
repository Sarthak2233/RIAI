# Project Context

- **Schema Version:** 1.0
- **Last Verified:** YYYY-MM-DD
- **Verified Against Commit:** <short-sha>
- **Status:** partial

> Sanitized, team-shareable repository facts only (see `docs/project-context-guide.md`). Never store secrets, PII, chat transcripts, or personal learning profiles here. Live code always beats stale entries.

## Identity & Scope

- **System:** <name and 1-line purpose>
- **Scale / Stage:** <e.g., internal tool ~50 users | production API>
- **Primary Entry Points:** <e.g., `src/index.js`, `src/routes/`>
- **Non-Goals:** <explicitly out of scope>

## Observed Architecture & Stack

- **Runtime & Frameworks:** <verified version + file ref, e.g., `package.json`>
- **Data Stores & External Services:** <verified only; note absent infra too>
- **Tests & Checks:** <exact test command + runner, or `none observed`>

## Conventions & Hard Invariants

- **Repo Policies:** <link `AGENTS.md`, `CLAUDE.md`, or coding standards>
- **Auth / Error / Data Rules:** <key non-negotiable conventions with file refs>

## Active Contracts & Interfaces

| Contract | Owner Module | Status | Source Ref | Last Verified |
|---|---|---|---|---|
| `<METHOD /path or schema>` | `<module>` | `active` | `<path/to/file>` | `YYYY-MM-DD` |

## Approved Decisions & Constraints

- <e.g., ADR link + 1-line decision summary; do not duplicate full ADR text>

## Known Debt, Risks & Failure Modes

- <concrete risk + observed file ref; omit speculative items>

## Assumed / Unverified Items

- <anything not yet inspected or verified against production/runtime>

## Refresh Triggers

- Schema migration, API/auth contract break (mark replaced rows `superseded`), major new dependency/service, `Last Verified` > 30 days stale, or commit drift in touched modules.
- Do **not** rewrite this file after trivial typo or formatting edits.
