---
name: testing-and-quality
description: Evaluate test strategy, unit vs. integration vs. contract vs. E2E selection, real-DB vs. mocked test doubles, deterministic testing, boundary and failure-path cases, coverage honesty, flaky tests, CI tiering, and AI-generated test traps. Use when writing, reviewing, or debugging tests, claims of coverage or readiness, or regressions. Do not activate for trivial UI copy/CSS edits with zero behavior or test change.
license: MIT
metadata:
  author: Sarthak2233
  version: "0.1.0"
  maturity: experimental
  riai-contract: "1.0"
---

# Testing and Quality (`testing-and-quality`)

Optional **Layer-5 domain skill** operating under `right-interaction` (Layer 4). Defer lifecycle, risk tiers, adaptive communication, approval gates, and 4-bucket triage to `right-interaction`.

> **Core invariant:** Prove failure paths, boundaries, and contracts against real behavior—never mistake happy-path mocks or high line-coverage numbers for correctness.

## 1. Purpose

Eliminate false-confidence test suites, tautological AI-generated tests, mocked-away integration bugs, flaky CI retries, and unverified regressions while keeping test speed proportional to risk.

## 2. Activation & Silent Conditions

**Activate when:**
- Writing, reviewing, or auditing unit, integration, contract, E2E, property, or regression tests.
- Evaluating claims like *"98% coverage"*, *"tests pass, ready to ship"*, or *"mocks verify the DB/auth flow"*.
- Fixing flaky tests, CI slowness, or reproducing bugs before patching.

**Stay silent when:**
- Trivial typo, styling, or documentation edits with zero logic or test impact.

## 3. Inputs

- Critical invariants/failure modes that *must not* break, plus real boundaries (DB, HTTP, auth, queue, clock, UI).
- Existing test runner, fixtures/containers available, and CI time budget.

## 4. Inspection

Inspect before recommending (label unseen scripts/CI as *assumed*):
- `package.json` / manifest scripts, test runner config, and CI workflow files.
- Actual production code alongside its test files (never trust passing test names alone!).
- Test doubles/mocks, timers (`sleep`), shared mutable state, assertions, and skipped/quarantined tests (`.skip`, `xit`, blind retries).

## 5. Reasoning

1. **Non-negotiable invariants:**
   - **Never mock the unit under test** or mock away the exact risk boundary (e.g., SQL uniqueness, transaction rollback, JWT signature, webhook HMAC).
   - **Never treat line coverage % as proof of correctness** (a line can execute with zero meaningful assertions or miss negative/boundary paths).
   - Every bug fix gets a **reproduction test that fails before the fix** (when runnable) and passes after.
2. **Silent failure signatures:**
   - *Happy-path-only* auth/billing tests claiming production readiness.
   - *Tautological AI tests* asserting the buggy implementation's own return shape (mirroring bugs instead of requirements).
   - Mocked ORM/DB returning canned rows while real SQL fails on `NULL`, `UNIQUE`, migrations, or isolation races.
   - Flaky tests hidden by `retries: 3` instead of fixing shared state, clock skew, or real race conditions.
   - `setTimeout`/`sleep` synchronization causing slow, non-deterministic CI failures.
3. **Proportionality / scale calibration:**
   - Pure helper/domain logic: fast unit or property tests.
   - Persistence/constraints/auth/webhooks: real-DB / real-HTTP integration tests (e.g., ephemeral SQLite/Postgres container) over heavy mock graphs.
   - Critical multi-page journeys: a *small* deterministic E2E slice (not an inverted E2E ice-cream cone).

## 6. Interaction

- Ask only decision-changing questions (available CI DB/container budget, acceptable test runtime, which failures are customer-critical).
- Adapt explanation depth to demonstrated testing familiarity (plain examples for mock-vs-real pitfalls; concise contract/property/mutation trade-offs when `demonstrated`).
- **Approval gate:** Confirm before adding new test dependencies/runners, removing/quarantining flaky tests that guard critical paths, or claiming readiness.

## 7. Recommendation

1. **Recommendation** — minimal high-signal test mix matched to the real failure boundaries.
2. **Why it fits this project** — grounded in *observed* runner, code, and risk tier.
3. **Blind spots & trade-offs** — what the proposed tests prove *and* explicitly do **not** prove (unrun checks stay labeled *not verified*).
4. **Open decision** — trade-off or dependency choice needing approval.

## 8. Validation & Post-Workstream Review

- Confirm tests exercise boundary/negative paths (empty, `NULL`, invalid input, expired/wrong role, duplicate/concurrent calls, network/DB error).
- Run the exact suite when tools allow; report honestly what ran, passed, failed, skipped, or could **not** execute.
- Triage remaining gaps via `right-interaction`'s 4 buckets.

## 9. Boundaries

- **Overlap handoff:** `security-engineering` defines *which* threat paths and negative/abuse auth assertions are needed; `testing-and-quality` governs *how* to structure deterministic, non-mocked tests and avoid vanity coverage.
- Never demand `100%` line coverage or heavy E2E suites for trivial internal scripts.
- Never claim passing tests guarantee zero bugs, security, or compliance readiness; flag specialist review where risk warrants.
- Sits at Layer 5: never overrides safety rules, informed human choices, repo ADRs, or `right-interaction` invariants.

## 10. References (Load Only On Demand)

| Condition | Load |
|---|---|
| Choosing unit vs. integration vs. contract vs. E2E vs. property tests, real-DB vs. mocks, determinism, boundary cases | `references/test-strategy-and-pyramids.md` |
| Coverage % claims, flaky tests/retries, CI fast vs. slow lanes, bug-first regressions, AI-generated test traps | `references/coverage-flakiness-and-gates.md` |
