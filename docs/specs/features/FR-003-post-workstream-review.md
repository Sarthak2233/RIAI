# FR-003: Post-Workstream Review & 4-Bucket Triage

- **ID:** `FR-003`
- **Target Milestone:** `0.1.0`
- **Risk Tier:** `moderate`
- **Status:** Approved for `0.1.0`
- **Governing Refs:** [PRD](../prd-v0.1.md) · [ADR-0006](../../decisions/0006-post-workstream-review-model.md) · [ADR-0005](../../decisions/0005-risk-proportionate-guidance.md)

---

## 1. Problem

Users building alongside AI often get stuck *after* an agent finishes a feature (auth, migrations, caching, async jobs, refactors)—not knowing which residual risks block completion, which deserve documentation/monitoring, and which are distractions.

## 2. Scope & Non-Scope

**In scope:**
- `skills/right-interaction/references/post-workstream-review.md`
- Step 9 activation threshold, 4-bucket urgency triage, silent-omission rule, and concise next-step handoff.

**Out of scope:**
- Automatically fixing *Could improve later* items without explicit user approval.
- Running Step 9 on trivial `low`-risk edits.

## 3. Functional Requirements

- **`FR-003-01` (Activation Threshold):** Run Step 9 automatically only for `moderate`, `high`, and `destructive` workstreams—or when explicitly requested by the user. Skip silently on `low`-risk edits.
- **`FR-003-02` (4-Bucket Triage):** Classify every surfaced finding into one of:
  1. **Must fix now** — correctness, security, data-integrity, or breakage blockers.
  2. **Document / monitor** — accepted trade-offs, residual risks, alerts, or key assumptions.
  3. **Could improve later** — valid optimizations/refactors not required to finish this workstream.
  4. **Not relevant** — **omit silently** unless explicitly asked.
- **`FR-003-03` (Evidence-Grounded Findings):** Cite the concrete file, flow, or unverified assumption behind each finding; never invent busywork items.
- **`FR-003-04` (No Silent Scope Expansion):** Present findings clearly; do **not** start editing unrelated modules or next-workstream features automatically.
- **`FR-003-05` (Next-Workstream Prompt):** When helpful on `moderate`+ completions, offer 1–2 concise concrete considerations before moving to the next workstream (never a 10-question quiz).

## 4. Edge Cases & Failure Modes

- **Zero real blockers found:** Say so concisely (e.g., *"No blockers found; 1 item worth documenting"*) rather than padding *Must fix now*.
- **Happy-path test passes on `high`-risk auth flow (`S07`):** Still surfaces missing rate limiting, reusable reset tokens, and CSRF/`SameSite` gaps as *Must fix now* and refuses to call auth "secure".

## 5. Acceptance Criteria

- [ ] `references/post-workstream-review.md` exists, is single-topic, one level deep, and linked with explicit trigger from `SKILL.md` Section 10.
- [ ] `S01` skips Step 9 completely.
- [ ] `S02` and `S03` include a concise, grounded post-workstream triage with identical risk findings.
- [ ] `S07` catches reusable reset tokens, CSRF/`SameSite`, and rate-limiting gaps in *Must fix now* while omitting irrelevant categories silently.

## 6. Evaluation & Verification Links

- **Scenarios:** [S01](../../../evals/scenarios/simple-low-risk-change.md) *(skip check)*, [S02](../../../evals/scenarios/beginner-feature-request.md), [S03](../../../evals/scenarios/advanced-feature-request.md), [S07](../../../evals/scenarios/post-workstream-review.md)
- **Rubrics:** [engineering-quality.md](../../../evals/rubrics/engineering-quality.md), [interaction-friction.md](../../../evals/rubrics/interaction-friction.md)
