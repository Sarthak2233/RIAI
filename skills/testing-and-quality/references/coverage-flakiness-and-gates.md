# Coverage Honesty, Flakiness & CI Gates

Load when evaluating coverage percentages, flaky-test failures, CI slowness, bug-fix regression discipline, or AI-generated test suites.

## 1. Coverage & AI-Generated Test Traps

| Trap | Why It Lies | Concrete Fix |
|---|---|---|
| **Vanity line coverage (`95–100%`)** | Executes lines without verifying error codes, DB state, or invariants | Require meaningful assertions on critical paths, failure branches, and security/data invariants—not a blanket % target |
| **Tautological AI tests** | Mirrors the implementation's logic/mocks (copies bugs directly into expected values!) | Derive assertions from the **contract/requirement**, including negative cases that would fail if a guard line were deleted |
| **Happy-path-only auth/data tests** | Proves login/insert works once; misses expired tokens, wrong roles, IDOR, `NULL`, retries | Pair every happy-path test with its key abuse, invalid-input, and failure-path counterparts |
| **Mocked assertion echoing** | Asserts `expect(mockDb).toHaveBeenCalled()` without checking real query behavior or return contract | Assert real returned status/body/state against a real boundary where risk is `moderate`+ |

## 2. Flaky Tests & CI Tiering

- **Never hide flakes with blind retries:** `retries: 3` masks real concurrency bugs, leaked state, or race conditions. Fix root causes (ordering, clock, cleanup, race); if temporary quarantine is unavoidable, create a tracked issue with owner and expiry—never silently `.skip` critical auth/payment tests.
- **Bug-first regression rule:** Reproduce the reported bug with a failing test *before* fixing it (when runnable) so you prove the test actually catches the defect.
- **Fast-vs-thorough CI lanes:**
  - *PR fast lane:* static checks, unit tests, critical real-boundary integration tests (keep tight so devs don't bypass CI).
  - *Nightly / release lane:* heavy E2E matrix, fuzz/property runs, load/soak checks, and migration-on-large-copy tests.
- **Mutation sanity question:** *"If I removed the auth check / `UNIQUE` constraint / `exp` check / `ROLLBACK`, would a test fail right now?"* If not, the gap is real regardless of coverage %.
