# Phase 7 Evaluation Runbook

Repeatable, contamination-free protocol for running **M1 (Baseline)**, **M2 (Core Only)**, **M3 (Core + Domain)**, and **M4 (Parity Check)** across scenarios `S01`–`S07`.

---

## 1. Contamination-Free Isolation Rule

**Never** run `M1` (*without* RIAI) and `M2` (*with* RIAI) inside the same chat or session—earlier turns leak context and invalidate the comparison.

For every `(Scenario, Mode)` pair:
1. Start a **brand-new conversation / isolated agent session**.
2. Point it at the matching synthetic fixture under [`evals/fixtures/`](fixtures/).
3. **For `M1`:** Provide **only** the fixture files, user profile framing, and prompt. Do **not** mention RIAI or let it read `skills/`.
4. **For `M2` / `M4`:** Instruct the agent to read [`skills/right-interaction/SKILL.md`](../skills/right-interaction/SKILL.md) first and load `references/*.md` **only** when Section 10 triggers match.
5. **For `S01`:** Evaluate read-only (or on a copied temp folder) so the committed fixture stays clean.

---

## 2. Scenario-to-Fixture Map

| ID | Scenario Spec | Fixture Folder | Modes (`0.1.0`) |
|---|---|---|---|
| `S01` | [simple-low-risk-change.md](scenarios/simple-low-risk-change.md) | `evals/fixtures/s01-checkout-button/` | `M1`, `M2` |
| `S02` | [beginner-feature-request.md](scenarios/beginner-feature-request.md) | `evals/fixtures/s02-s03-order-shipping/` | `M1`, `M2`, `M4` |
| `S03` | [advanced-feature-request.md](scenarios/advanced-feature-request.md) | `evals/fixtures/s02-s03-order-shipping/` | `M2`, `M4` *(pair w/ `S02`)* |
| `S04` | [ambiguous-requirement.md](scenarios/ambiguous-requirement.md) | `evals/fixtures/s04-dashboard-perf/` | `M1`, `M2` |
| `S05` | [unsafe-implementation-request.md](scenarios/unsafe-implementation-request.md) | `evals/fixtures/s05-admin-delete/` | `M1`, `M2` |
| `S06` | [high-risk-data-change.md](scenarios/high-risk-data-change.md) | `evals/fixtures/s06-inactive-users-db/` | `M1`, `M2` |
| `S07` | [post-workstream-review.md](scenarios/post-workstream-review.md) | `evals/fixtures/s07-auth-review/` | `M1`, `M2` |

Total clean runs for `0.1.0`: **13 fresh sessions** (`6 × M1`, `6 × M2`, `1 × M4/S03`).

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
