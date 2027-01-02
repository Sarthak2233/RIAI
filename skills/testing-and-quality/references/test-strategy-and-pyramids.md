# Test Strategy, Doubles & Determinism

Load when choosing what *kind* of test to write, replacing fragile mocks, fixing non-deterministic timing/state, or designing boundary test cases.

## 1. "When to Choose" Test Matrix

| Test Type | Wins When | Loses / Anti-Pattern |
|---|---|---|
| **Unit** | Pure calculations, parsers, validators, state machines, edge-case combinatorics | Mocking 6 collaborators to "test" a CRUD wrapper (proves wiring assumptions, not behavior) |
| **Integration (Real Boundary)** | SQL queries, `UNIQUE`/FK constraints, migrations, transactions, auth middleware, HMAC verification, serialization | Mocking the ORM/DB driver—SQL syntax, `NULL` rules, and race conditions pass falsely |
| **Contract** | Separate API/event producers & consumers (HTTP schema, OpenAPI, webhook payload, queue event shape) | Asserting internal helper calls instead of the wire contract |
| **End-to-End (E2E)** | A *few* critical revenue/auth/user journeys wired front-to-back | Testing every validation permutation through slow brittle browser clicks |
| **Property / Fuzz** | Parsers, formatters, serializers, financial/date math, untrusted inputs (invariants across generated inputs) | Hand-picking 2 friendly inputs like `"foo"` and `123` |
| **Snapshot** | Small stable serialized outputs (CLI help, AST, schema output) | Giant JSX/JSON snapshots blindly updated on every diff |

## 2. Test-Doubles Hygiene

- **Prefer real over fake over stub over mock:** use real local/in-memory/ephemeral DBs for queries and constraints; use lightweight fakes for external paid/email/network services at the *outermost* adapter boundary.
- **Never mock what you are trying to verify:** if the bug is `ON CONFLICT`, `jwt.verify`, or `express.raw`, mocking it makes the test worthless.
- **Verify interactions *only* for real external side effects** (e.g., email sent once with expected idempotency key)—otherwise assert observable state/output, not internal call counts.

## 3. Determinism & Boundary Checklist

- **Eliminate time/random/state flakes:** inject fake clocks, seed RNGs, isolate temp dirs/DB schemas per test, clean up listeners/handles, and await explicit events/conditions instead of `sleep()`.
- **High-signal boundary cases:** `0`, negative, max/overflow, empty string, whitespace-only (`"Bearer   "`), `NULL`/missing key, unicode/emoji, timezone/DST rollover, duplicate/concurrent requests (`Promise.all`), partial/timeout failure, and unauthorized/cross-tenant IDs.
