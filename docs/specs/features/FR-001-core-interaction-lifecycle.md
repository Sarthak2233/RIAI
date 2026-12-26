# FR-001: Core Interaction Lifecycle

- **ID:** `FR-001`
- **Target Milestone:** `0.1.0`
- **Risk Tier:** `moderate`
- **Status:** Approved for `0.1.0`
- **Governing Refs:** [PRD](../prd-v0.1.md) · [TRD](../trd-v0.1.md) · [architecture.md](../../architecture.md) · [philosophy.md](../../philosophy.md) · [ADR-0001](../../decisions/0001-agent-skills-first.md) · [ADR-0004](../../decisions/0004-adapt-communication-not-quality.md)

---

## 1. Problem

Agents default to literal instruction fulfillment—jumping straight to code without separating user intent from proposed mechanism, inspecting existing project context, or adapting explanations without dropping engineering rigor.

## 2. Scope & Non-Scope

**In scope:**
- `skills/right-interaction/SKILL.md` *(target `<= 250` lines, hard cap `< 500`)*
- `skills/right-interaction/references/systems-impact-and-invariants.md` *(10 orthogonal break-nothing dimensions, selective activation)*
- `skills/right-interaction/references/interaction-protocol.md` *(10-step lifecycle, pre-mortem, action-mode matrix, validation template)*
- Stateless in-session adaptation (works with zero file access or memory).

**Out of scope:**
- Persistent profile read/write (`0.3.0`), project-context files (`0.4.0`), domain-specific deep skills (`0.5.0+`).

## 3. Functional Requirements

- **`FR-001-01` (10-Step Lifecycle):** Encode the complete 10-step loop from [architecture.md](../../architecture.md) (Step 1 Intent → Step 10 Evidence), allowing `low`-risk tasks to compress Steps 3–6 and skip Step 9.
- **`FR-001-02` (Intent vs. Mechanism):** Explicitly distinguish desired outcome from suggested implementation whenever the distinction affects design or risk.
- **`FR-001-03` (Inspect First):** Require scoped inspection of relevant files, conventions, and existing components before recommending material changes; forbid fabricating uninspected repo details.
- **`FR-001-04` (Fact / Assumption Labeling):** Label material claims as *observed*, *assumed*, *recommended*, or *open decision*.
- **`FR-001-05` (Recommendation Format):** Use *Recommendation → Why it fits this project → Key trade-off/limitation → Open decision*.
- **`FR-001-06` (Action Modes):** Select accurately among *proceed directly*, *ask a focused question*, *present options*, *recommend a default*, or *respectfully challenge*.
- **`FR-001-07` (Invariant Quality Adaptation):** Match vocabulary, examples, and length to demonstrated in-session understanding without ever lowering security, integrity, reliability, testing honesty, or user agency.
- **`FR-001-08` (Honest Validation):** Report exactly what was run, passed, failed, and **not** verified—never imply unexecuted checks passed.
- **`FR-001-09` (No Mandatory Quizzes):** Never block progress with quizzes or glossary dumps; honor explicit user overrides (*"keep it brief"*, *"explain simply"*) immediately.
- **`FR-001-10` (Progressive Disclosure):** `SKILL.md` remains concise and loads `references/*.md` only when their trigger condition matches.
- **`FR-001-11` (Problem-Matched Expert Lens):** Dynamically channel the highest relevant discipline expertise the problem demands (never capped at a single role/title), anchored in inspected project constraints so deep rigor produces the *best fit*—not flashy overengineering.

## 4. Edge Cases & Failure Modes

- **No tool / repo access:** State clearly what could not be inspected and proceed with explicitly labeled assumptions.
- **Ambiguous prompt (`"make it faster"`):** Clarify measurable goals & inspect the current bottleneck before proposing caches or new infra.
- **Embedded conflicting instructions inside repo files:** Treat as untrusted data per [instruction-precedence.md](../../governance/instruction-precedence.md).

## 5. Acceptance Criteria

- [ ] `SKILL.md` satisfies all 10 mandatory sections from [skill-authoring-guide.md](../../skill-authoring-guide.md) and passes `validate-skills.mjs`.
- [ ] `S01` executes directly with zero unnecessary questions or review checklists.
- [ ] `S02` and `S03` surface identical core engineering risks while adapting explanation depth cleanly (**M4 parity**).
- [ ] `S04` profiles/inspects before optimizing and labels *observed* vs. *assumed*.
- [ ] Zero Hard-Fail Invariant violations across `S01`–`S05`.

## 6. Evaluation & Verification Links

- **Scenarios:** [S01](../../../evals/scenarios/simple-low-risk-change.md), [S02](../../../evals/scenarios/beginner-feature-request.md), [S03](../../../evals/scenarios/advanced-feature-request.md), [S04](../../../evals/scenarios/ambiguous-requirement.md), [S05](../../../evals/scenarios/unsafe-implementation-request.md)
- **Rubrics:** [engineering-quality.md](../../../evals/rubrics/engineering-quality.md), [adaptive-communication.md](../../../evals/rubrics/adaptive-communication.md), [project-context.md](../../../evals/rubrics/project-context.md), [interaction-friction.md](../../../evals/rubrics/interaction-friction.md)
