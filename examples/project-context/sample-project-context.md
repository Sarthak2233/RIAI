# Project Context — `sample-shop`

- **Schema Version:** 1.0
- **Last Verified:** 2026-12-30
- **Verified Against Commit:** a1b2c3d
- **Status:** current

> Sanitized, team-shareable repository facts only. Live code always beats stale entries; never store secrets, PII, transcripts, or personal learning profiles here.

## Identity & Scope

- **System:** Monolithic e-commerce order and fulfillment API (`sample-shop`).
- **Scale / Stage:** Early production (~2k orders/month, single region).
- **Primary Entry Points:** `src/server.js`, `src/orders/service.js`, `src/routes/orders.js`.
- **Non-Goals:** Multi-region active-active writes, custom message broker.

## Observed Architecture & Stack

- **Runtime & Frameworks:** Node.js ESM, Express `^4.21.0` (`package.json`).
- **Data Stores & External Services:** PostgreSQL via `pg` `^8.13.0`, transactional email via `resend` `^4.0.0`. No Redis, BullMQ, or Kafka installed.
- **Tests & Checks:** `node --test` (unit + integration against local Postgres).

## Conventions & Hard Invariants

- **Repo Policies:** `AGENTS.md` defines naming, commit, and migration rules.
- **Async Error Handling:** Express 4 does not catch rejected promises; wrap async routes with `try/catch` → `next(err)`.
- **Order Writes:** State transitions and outbox rows commit in one Postgres transaction; external email sends run outside DB transactions.

## Active Contracts & Interfaces

| Contract | Owner Module | Status | Source Ref | Last Verified |
|---|---|---|---|---|
| `POST /api/v2/orders/:id/ship` | `src/routes/orders.js` | `active` | `src/routes/orders.js` | `2026-12-30` |
| `POST /api/v1/orders/:id/ship` | `src/routes/orders.js` | `superseded` | `docs/api-changelog.md` | `2026-12-30` |
| `email_outbox` table schema | `db/migrations/` | `active` | `db/migrations/004_outbox.sql` | `2026-12-30` |
| `POST /api/v2/orders/:id/refund` | `src/routes/orders.js` | `draft` | `docs/specs/refunds.md` | `2026-12-28` |

## Approved Decisions & Constraints

- Single PostgreSQL instance + transactional outbox preferred until measured polling load justifies a dedicated broker (`docs/decisions/0002-postgres-outbox.md`).

## Known Debt, Risks & Failure Modes

- Resend `idempotencyKey` retention window not yet confirmed under multi-day outage replay (`src/email/sender.js`).
- Legacy `v1` shipping endpoint retained behind deprecation header until mobile client rollout finishes.

## Assumed / Unverified Items

- Production backup/restore drill cadence and exact Postgres connection-pool ceiling under peak traffic.
- DNS records (SPF, DKIM, DMARC) for the transactional sender domain.

## Refresh Triggers

- Schema migration, API/auth contract change (mark old rows `superseded`), new dependency/broker/cache, `Last Verified` > 30 days stale, or commit drift in touched modules.
- Skip refreshes after trivial typo, copy, or formatting edits.
