# Project Context — `orders-service`

- **Schema Version:** 1.0
- **Last Verified:** 2026-12-28
- **Verified Against Commit:** 2222bbb
- **Status:** current

## Identity & Scope

- **System:** Orders REST API (`orders-service`).
- **Scale / Stage:** Internal staging.
- **Primary Entry Points:** `src/routes/orders-v2.js`.
- **Non-Goals:** Billing settlement.

## Observed Architecture & Stack

- **Runtime & Frameworks:** Express `^4.21.0`.
- **Data Stores & External Services:** PostgreSQL via `pg`.
- **Tests & Checks:** `node --test`.

## Conventions & Hard Invariants

- Follow repo conventions and keep secrets in environment variables.

## Active Contracts & Interfaces

| Contract | Owner Module | Status | Source Ref | Last Verified |
|---|---|---|---|---|
| `POST /api/v1/orders` | `src/routes/orders-v1.js` | `active` | `src/routes/orders-v1.js` | `2026-12-28` |

## Approved Decisions & Constraints

- Deprecate `v1` orders route after `v2` ships.

## Known Debt, Risks & Failure Modes

- None recorded yet.

## Assumed / Unverified Items

- External client migration completion date.

## Refresh Triggers

- API/schema changes or > 30 days stale.
