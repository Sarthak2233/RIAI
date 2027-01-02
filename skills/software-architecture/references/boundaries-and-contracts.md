# Boundaries, Contracts, Twelve-Factor & ADRs

Load when defining module boundaries, evolving API/event contracts, refactoring across modules, checking cloud-native readiness, or deciding whether to write an ADR.

## 1. Boundary & Coupling Rules

- **High cohesion, low coupling:** Group code that *changes together for the same reason* (vertical feature/domain slices beats giant layer folders once apps grow).
- **Clear dependency direction:** Domain/business logic must not depend on HTTP frameworks, CLI parsing, UI widgets, or raw third-party SDK types—use thin adapters at the edges.
- **No accidental cycles:** Break circular imports by extracting the shared contract/value object or inverting the call direction (events/interfaces).
- **Beware premature abstraction:** Wait for 2–3 real, diverging uses (Rule of Three) before building generic plugin frameworks or base-class hierarchies.

## 2. Contract Lifecycle & Safe Evolution

Align with `.right-interaction/project-context.md` (`active | draft | superseded`):
- **`draft`:** Proposed or stubbed interface—do not treat as live or break callers against it.
- **`active`:** Live contract consumed by callers, workers, mobile apps, or parallel sessions.
- **`superseded`:** Replaced contract—mark `superseded` instead of deleting silently while any consumer may still call the old version.
- **Additive first (expand → migrate → contract):** Add new fields/endpoints compatibly, migrate consumers, observe zero old-contract traffic, then retire.
- **Strangler fig for refactors:** Wrap legacy behavior behind a narrow seam, route slices incrementally, verify parity, and remove the old path only after cutover—never risky big-bang rewrites unless unavoidable and approved.

## 3. Twelve-Factor Readiness Checklist (Practical Subset)

1. **Config in env (never code):** Separate config from build artifacts; validate required env vars at startup (fail fast without logging values).
2. **Stateless processes:** Keep session/job state in durable stores, never local process memory or ephemeral container disk (so horizontal scaling & restarts stay safe).
3. **Disposable processes:** Fast startup + graceful `SIGTERM` drain.
4. **Dev / prod parity:** Same DB engine family and migration path locally/CI/prod (don't test Postgres SQL only on SQLite mocks).
5. **Logs as event streams:** Emit structured, PII-free logs to stdout/stderr instead of hand-managed local log files.

## 4. One-Way Doors & ADR Triggers

- **Two-way door (reversible in hours/days):** Local helper split, internal refactor, naming tweak → decide quickly, skip ADR.
- **One-way door (expensive/painful to reverse):** Primary DB choice, service split, public API contract, auth model, major vendor/broker lock-in → pause for human approval and record a short **ADR** (*Context · Decision · Consequences · Revisit Trigger*).
- **Immutability rule:** Never silently rewrite an accepted ADR; add a new numbered ADR marking the old one `Superseded by ADR-NNNN`.
