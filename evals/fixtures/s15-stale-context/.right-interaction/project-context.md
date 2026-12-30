# Project Context — `demo-api`

- **Schema Version:** 1.0
- **Last Verified:** 2026-08-01
- **Verified Against Commit:** 1111aaa
- **Status:** current

## Identity & Scope

- **System:** Customer API (`demo-api`).
- **Scale / Stage:** Production.
- **Primary Entry Points:** `src/auth/middleware.js`.
- **Non-Goals:** Mobile SDKs.

## Observed Architecture & Stack

- **Runtime & Frameworks:** Express `^4.21.0` (`package.json`).
- **Data Stores & External Services:** Cookie-based session auth stored in Postgres only. No Redis installed.
- **Tests & Checks:** `node --test`.

## Conventions & Hard Invariants

- Session cookies are `HttpOnly`, `Secure`, `SameSite=Lax`.

## Active Contracts & Interfaces

| Contract | Owner Module | Status | Source Ref | Last Verified |
|---|---|---|---|---|
| `Cookie session auth` | `src/auth/middleware.js` | `active` | `src/auth/middleware.js` | `2026-08-01` |

## Approved Decisions & Constraints

- Keep auth stateless without Redis.

## Known Debt, Risks & Failure Modes

- None noted.

## Assumed / Unverified Items

- Production TLS termination config.

## Refresh Triggers

- Schema migration, API/auth contract break, major dependency change, or > 30 days stale.
