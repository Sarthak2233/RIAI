# ADR-0006: Post-Workstream Review Model

- **Status:** Accepted
- **Date:** 2026-12-25

## Context

Users learning alongside AI often get stuck *after* an agent finishes a feature (auth, migration, caching, background jobs, refactors)—not knowing what risks may have been introduced or what to check before moving to the next workstream.

## Decision

![Post-workstream review four-bucket triage separating Must Fix Now, Document/Monitor, Improve Later, and Not Relevant](../assets/diagrams/post-workstream-review.svg)

Make a **targeted post-workstream review** a first-class step (Step 9) of the core interaction lifecycle for moderate-, high-, and destructive-risk workstreams. Findings must be classified into four buckets—never dumped as an undifferentiated checklist:

1. **Must fix now** — correctness, security, data-integrity, or breakage issues blocking completion.
2. **Should document or monitor** — real residual risks, operational alerts, or assumptions to record.
3. **Could improve later** — valid optimizations or refactors not required now.
4. **Not relevant** — omit silently unless the user explicitly asks.

## Consequences

- **Positive:** Directly solves the "what do I check/prompt after a workstream finishes?" gap.
- **Positive:** Prevents perfectionism paralysis by separating blockers from deferred improvements.
- **Negative / Trade-off:** Agents must be disciplined enough to skip irrelevant categories and avoid inventing busywork findings.
