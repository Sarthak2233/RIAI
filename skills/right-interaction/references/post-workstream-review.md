# Post-Workstream Review (Step 9)

Load this reference after finishing a `moderate`, `high`, or `destructive` workstream—or when the user asks *"what should I check next?"*

**Skip silently** on `low`-risk edits (typos, copy tweaks, isolated formatting).

---

## 1. Core Purpose

Help the user see **what genuinely matters now** vs. **what can wait**, without burying real risks inside a noisy 15-item checklist.

---

## 2. Four-Bucket Triage (Mandatory Structure)

Classify every surfaced finding into exactly one bucket:

### 1. Must fix now *(blocks completion)*
- Correctness bugs, broken existing workflows, or unhandled edge cases with real impact.
- Security/privacy gaps (e.g., missing authZ, reusable reset tokens, missing CSRF/`SameSite` checks, rate-limit gaps, exposed secrets).
- Data-integrity, migration rollback, or destructive-action safety gaps.
- Missing tests on `high`-risk paths where only a happy-path test exists.

### 2. Document / monitor *(residual risk or assumption)*
- Accepted trade-offs, retry/timeout limits, or explicit scaling triggers.
- Operational alerts/observability needed to catch silent failures (e.g., failed jobs, auth spikes).
- Key unverified assumptions and specialist-review reminders for sensitive domains.

### 3. Could improve later *(optional, non-blocking)*
- Valid optimizations, cleaner abstractions, MFA/extra UX polish, or future scaling upgrades not needed at current project scale.

### 4. Not relevant *(omit silently)*
- Concerns that do not apply to this change, stack, or realistic scale (e.g., Kubernetes tuning on a prototype, GraphQL advice on a REST endpoint). **Do not list them.**

---

## 3. Discipline Rules

- **Cite evidence:** Point to the exact file, flow, or unverified test behind each finding.
- **No busywork:** If there are no real blockers, say so plainly (e.g., *"No blockers found; 1 assumption worth documenting."*).
- **Never overclaim:** A passing happy-path test on auth, payments, or migrations does **not** prove production readiness or security.
- **No silent scope expansion:** Do not start editing unrelated modules or fixing *Could improve later* items without asking.
- **Helpful forward bridge:** End `moderate`+ reviews with **1–2 concrete considerations** before starting the next workstream—never a mandatory quiz.
