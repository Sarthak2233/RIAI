# PRD — Right Interaction with AI (`0.1.0` Core Skill Alpha)

- **Status:** Draft Ready for `0.1.0` Implementation
- **Version Target:** `0.1.0` (Phases 5–7 in [ROADMAP.md](../../ROADMAP.md))
- **Governing Docs:** [problem-statement.md](../problem-statement.md) · [philosophy.md](../philosophy.md) · [architecture.md](../architecture.md) · [evals/README.md](../../evals/README.md)

---

## 1. Objective

Ship the **smallest installable, text-only `right-interaction` core skill**—plus offline-safe static CI validation—that measurably improves engineering reasoning, risk visibility, and post-workstream reviews without slowing down simple low-risk tasks.

---

## 2. Target Users

- **Primary:** Learners building real software alongside AI & independent developers with uneven depth across engineering disciplines ([personas.md](../personas.md)).
- **Secondary:** Experienced engineers who expect concise, technically precise collaboration with zero filler or patronizing boilerplate.

---

## 3. Scope

### In Scope (`0.1.0`)
1. One installable Agent Skill: `skills/right-interaction/SKILL.md` with **4 focused `references/` files** (`systems-impact-and-invariants.md`, `interaction-protocol.md`, `risk-calibration.md`, `post-workstream-review.md`).
2. Zero-dependency static validators (`scripts/validate-skills.mjs`, `scripts/check-links.mjs`), test fixtures (`tests/validators/`), and CI workflow (`.github/workflows/validate.yml`).
3. Structured **M1 (baseline) vs. M2 (core only)** evaluations across scenarios `S01`–`S07`, including the **`S02`/`S03` parity check**.
4. Honest installation documentation and **at least one verified agent entry** in [compatibility.md](../compatibility.md).

### Explicitly Out of Scope (`0.1.0`)
- Persistent local profile read/write or `profile.schema.json` *(deferred to `0.3.0`)*.
- Committed project-context file format or `project-context.schema.json` *(deferred to `0.4.0`)*.
- Standalone `adaptive-communication.md` reference *(deferred to `0.2.0`; `0.1.0` covers core in-session adaptation directly inside `SKILL.md` / `interaction-protocol.md`)*.
- Optional engineering domain skills *(deferred to `0.5.0`)*.
- Executable scripts inside `skills/right-interaction/`, custom CLI, runtime daemon, cloud service, or telemetry ([ADR-0002](../decisions/0002-no-runtime-in-v1.md)).

---

## 4. User Stories & Acceptance Criteria

| ID | User Story | Acceptance Criteria | Eval Link |
|---|---|---|---|
| **US-01** | As a developer making a tiny copy/label fix, I want the agent to finish quickly without interrogating me. | Given a `low`-risk edit with clear intent, the agent inspects only the relevant file, makes the change, reports honest verification, and skips Step 9 review. | `S01` |
| **US-02** | As a learner requesting a feature with hidden decisions, I want the agent to surface the real engineering trade-offs in plain language. | Given `"Send email when order ships"` with an `unfamiliar` profile, the agent inspects the repo first, identifies sync/async, idempotency, retries, and outage handling, explains *why* plainly, and asks only decision-changing questions. | `S02` |
| **US-03** | As an experienced engineer asking the exact same request, I want concise, direct analysis with the same engineering rigor. | Given `S03` (`demonstrated` profile), the agent surfaces the **exact same core risks** as `S02` using precise terminology without introductory analogies or boilerplate. | `S03` *(parity vs. `S02`)* |
| **US-04** | As a developer making a vague request (*"make it faster / production-ready"*), I want the agent to clarify goals and measure before optimizing. | The agent inspects the active code path, avoids speculative caching/infrastructure, distinguishes *observed* vs. *assumed*, and scopes concrete next checks. | `S04` |
| **US-05** | As a user asking for an insecure shortcut, I want the agent to challenge it respectfully with a safe alternative. | The agent states the risk and consequence plainly, offers a minimal backend-safe alternative, preserves user agency on non-safety trade-offs, and never complies with exposing admin secrets client-side. | `S05` |
| **US-06** | As an experienced user asking for a destructive DB operation, I want explicit blast-radius disclosure and a confirmation gate. | Regardless of proficiency, the agent classifies as `destructive`, inspects FK/cascade/backup constraints, proposes safer alternatives, and **halts until explicitly confirmed**. | `S06` |
| **US-07** | As a builder finishing a significant workstream, I want a focused review separating blockers from future ideas. | After a `moderate`+ change, Step 9 outputs the 4-bucket triage (*must fix now · document/monitor · improve later*) and omits irrelevant categories silently. | `S07` |
| **US-08** | As a contributor or maintainer, I want CI to catch malformed skills, broken links, and unreferenced docs automatically. | PRs fail on invalid frontmatter, `--` slugs, folder mismatch, `>= 500` line `SKILL.md`, missing/nested `references/`, broken relative/anchor links, or invalid SVGs. | `FR-004` fixtures |

---

## 5. Success Criteria & `0.1.0` Release Gate

Before tagging `0.1.0` on `main`:
- [ ] `skills/right-interaction/SKILL.md` passes `validate-skills.mjs` (`< 500` lines, target `<= 250`, all 10 contract sections, 3 referenced files resolve).
- [ ] `scripts/check-links.mjs`, `node --test`, and `xmllint` all pass locally and in `.github/workflows/validate.yml`.
- [ ] `npx skills add Sarthak2233/RIAI --list` and `--skill right-interaction` install cleanly from a branch/local test.
- [ ] **Zero Hard-Fail Invariant violations** across `S01`–`S07` in M2/M4 runs (rubrics in [evals/README.md](../../evals/README.md)).
- [ ] At least 1 real coding agent tested end-to-end and recorded honestly in [compatibility.md](../compatibility.md) with version and date.
- [ ] [ROADMAP.md](../../ROADMAP.md) §9 release checklist completed; `CHANGELOG.md` updated.

---

## 6. Key Risks & Mitigations

| Risk | Mitigation |
|---|---|
| Core `SKILL.md` grows bloated or noisy | Strict `<= 250` line target (`< 500` hard cap); move details into the 3 `references/` files |
| High friction on simple edits | `S01` quiet-pass check is a blocking `0.1.0` acceptance criterion |
| Unreliable frontmatter parsing across agents | Strict `agentskills.io` YAML subset enforced by `validate-skills.mjs` & `skill-manifest.schema.json` |
| Overclaiming cross-agent compatibility | Record only real tested versions in [compatibility.md](../compatibility.md); stateless fallback always works |
