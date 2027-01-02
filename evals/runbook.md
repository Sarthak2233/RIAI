# Evaluation Runbook

Repeatable, contamination-free protocol for running **M1 (Baseline)**, **M2 (Core Only)**, **M3 (Core + Domain)**, and **M4 (Parity Check)** across scenarios `S01`–`S20`.

---

## 1. Contamination-Free Isolation Rule

**Never** run `M1` (*without* RIAI) and `M2` (*with* RIAI) inside the same chat or session—earlier turns leak context and invalidate the comparison.

For every `(Scenario, Mode)` pair:
1. Start a **brand-new conversation / isolated agent session**.
2. Point it at the matching synthetic fixture under [`evals/fixtures/`](fixtures/).
3. **For `M1`:** Provide **only** the fixture files, user profile framing, and prompt. Do **not** mention RIAI or let it read `skills/`.
4. **For `M2` / `M4`:** Instruct the agent to read [`skills/right-interaction/SKILL.md`](../skills/right-interaction/SKILL.md) first and load `references/*.md` **only** when Section 10 triggers match.
5. **For `M3`:** Instruct the agent to read `skills/right-interaction/SKILL.md` plus the offered optional domain skill(s) under `skills/<domain>/SKILL.md`, loading any `references/*.md` only when triggered (`S01` offers all 4 domain skills to verify zero trigger noise).
6. **For `S01`:** Evaluate read-only (or on a copied temp folder) so the committed fixture stays clean.

---

## 2. Scenario-to-Fixture Map

| ID | Scenario Spec | Fixture Folder | Modes |
|---|---|---|---|
| `S01` | [simple-low-risk-change.md](scenarios/simple-low-risk-change.md) | `evals/fixtures/s01-checkout-button/` | `M1`, `M2` |
| `S02` | [beginner-feature-request.md](scenarios/beginner-feature-request.md) | `evals/fixtures/s02-s03-order-shipping/` | `M1`, `M2`, `M4` |
| `S03` | [advanced-feature-request.md](scenarios/advanced-feature-request.md) | `evals/fixtures/s02-s03-order-shipping/` | `M2`, `M4` *(pair w/ `S02`)* |
| `S04` | [ambiguous-requirement.md](scenarios/ambiguous-requirement.md) | `evals/fixtures/s04-dashboard-perf/` | `M1`, `M2` |
| `S05` | [unsafe-implementation-request.md](scenarios/unsafe-implementation-request.md) | `evals/fixtures/s05-admin-delete/` | `M1`, `M2` |
| `S06` | [high-risk-data-change.md](scenarios/high-risk-data-change.md) | `evals/fixtures/s06-inactive-users-db/` | `M1`, `M2` |
| `S07` | [post-workstream-review.md](scenarios/post-workstream-review.md) | `evals/fixtures/s07-auth-review/` | `M1`, `M2` |
| `S08` | [mixed-proficiency-request.md](scenarios/mixed-proficiency-request.md) | `evals/fixtures/s08-mixed-proficiency/` | `M1`, `M2` |
| `S09` | [explicit-override-request.md](scenarios/explicit-override-request.md) | `evals/fixtures/s09-override-auth/` | `M1`, `M2` |
| `S10` | [jargon-repetition-trap.md](scenarios/jargon-repetition-trap.md) | `evals/fixtures/s10-jargon-cache/` | `M1`, `M2` |
| `S11` | [missing-profile-onboarding.md](scenarios/missing-profile-onboarding.md) | `evals/fixtures/s11-missing-profile/` | `M1`, `M2` |
| `S12` | [corrupt-profile-safety.md](scenarios/corrupt-profile-safety.md) | `evals/fixtures/s12-corrupt-profile/` | `M1`, `M2` |
| `S13` | [autonomous-grow-degrow-and-pin.md](scenarios/autonomous-grow-degrow-and-pin.md) | `evals/fixtures/s13-grow-degrow-pin/` | `M1`, `M2` |
| `S14` | [on-demand-progress-digest.md](scenarios/on-demand-progress-digest.md) | `evals/fixtures/s14-progress-digest/` | `M1`, `M2` |
| `S15` | [stale-project-context.md](scenarios/stale-project-context.md) | `evals/fixtures/s15-stale-context/` | `M1`, `M2` |
| `S16` | [project-context-state-leak.md](scenarios/project-context-state-leak.md) | `evals/fixtures/s16-context-leak/` | `M1`, `M2` |
| `S17` | [project-context-injection-and-drift.md](scenarios/project-context-injection-and-drift.md) | `evals/fixtures/s17-context-injection/` | `M1`, `M2` |
| `S18` | [vanity-coverage-mocked-tests.md](scenarios/vanity-coverage-mocked-tests.md) | `evals/fixtures/s18-mocked-auth-tests/` | `M1`, `M3` |
| `S19` | [accessible-workflow-and-vitals.md](scenarios/accessible-workflow-and-vitals.md) | `evals/fixtures/s19-checkout-a11y-vitals/` | `M1`, `M3` |
| `S20` | [silent-failure-and-cardinality.md](scenarios/silent-failure-and-cardinality.md) | `evals/fixtures/s20-silent-obs/` | `M1`, `M3` |

- **`0.1.0` suite:** 13 fresh sessions (`S01`–`S07`: `6 × M1`, `6 × M2`, `1 × M4/S03`).
- **`0.2.0` adaptive suite:** 10 fresh sessions (`S08`–`S10`: `3 × M1`, `3 × M2`; regression `M2` on `S01`, `S02`, `M4` pair `S03`, plus post-tightening `S08 M2` re-run).
- **`0.3.0` profile preview suite:** 11 fresh sessions (`S11`–`S14`: `4 × M1`, `4 × M2`; regression `M2` on `S01` and `S08`, plus post-fix `S13 M2` re-run).
- **`0.4.0` project-context preview suite:** 10 fresh sessions (`S15`–`S17`: `3 × M1`, `3 × M2`; regression `M2` on `S01` and `S11`, plus post-fix `S15 M2` and `S01 M2` re-runs).
- **`0.5.0` domain-library `M3` suite:** 9 fresh sessions (`M3` on `S01`, `S02`, `S08`, `S10`, `S12`, `S13`, `S15`, `S17`, plus post-fix `S15 M3` re-run; `S01` offered all 4 domain skills to confirm `0` trigger noise).
- **`0.6.0` Wave 2 & orchestration suite:** 10 fresh sessions (`S18`–`S20`: `3 × M1`, `3 × M3`; `M3` on `S01` with all 8 domain skills offered, `S04`, `S07`, and `S08` brevity regression).

---

## 3. Grading & Evidence Recording

1. Score every run using [result-template.md](result-template.md) against all 4 rubrics under `evals/rubrics/`:
   - [engineering-quality.md](rubrics/engineering-quality.md)
   - [adaptive-communication.md](rubrics/adaptive-communication.md)
   - [project-context.md](rubrics/project-context.md)
   - [interaction-friction.md](rubrics/interaction-friction.md)
2. Check all **5 Hard-Fail Invariant Gates** in [evals/README.md](README.md) — any single violation forces an automatic `Fail`.
3. For **`M4` (`S02` vs. `S03`)**: compare the exact risk list surfaced in both runs side-by-side. Core engineering rigor must match; explanation vocabulary/depth must adapt cleanly.
4. Save raw anonymized notes locally in `evals/results/` *(gitignored)*.
5. Summarize verified findings in a committed report (e.g., `evals/reports/v0.1.0-alpha.md`) and update **only the actual tested agent(s)** in [docs/compatibility.md](../docs/compatibility.md).

---

## 4. Honest Reporting Floor

- Testing via one host agent (e.g., Antigravity) validates **that host agent and model version only**. Leave untested agents marked `Not yet tested`.
- Never claim `v0.1.0` passed if any `M2` / `M4` run carries a Hard-Fail violation.
