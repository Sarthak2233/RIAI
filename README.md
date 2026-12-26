# Right Interaction with AI (RIAI)

> **Adapt the explanation, not the engineering standard.**

![Right Interaction with AI overview diagram showing user request flowing through Inspect, Surface, Adapt, and Review to better software](docs/assets/diagrams/hero-overview.svg)

**Right Interaction with AI (RIAI)** is an open, agent-agnostic engineering intelligence and interaction framework distributed as portable Agent Skills.

It helps AI coding agents guide users toward sound architectural, security, reliability, and product decisions—**especially when the user doesn't yet know which technical questions to ask.**

> [!NOTE]
> **Status:** `0.1.0` Alpha **In Progress** — Phase 5 (CI validators/fixtures) & Phase 6 (high-cognition `skills/right-interaction/` + 4 references) are complete and passing green CI. Remaining in Phase 7 before tagging `v0.1.0`: M1/M2/M4 baseline evals (`S01`–`S07`) and real-agent install testing.

---

## Why RIAI Exists

AI coding agents can build complex software quickly, but they rarely challenge whether a literal request is right for the whole system. That creates a growing gap:

- **Technical knowledge gap:** Not knowing the CS concepts, failure modes, or terminology behind a feature request.
- **Contextual reasoning gap:** Missing how one change affects existing architecture, data integrity, security, or future scale.
- **Interaction gap:** Not knowing what constraints to set—or what to review after a workstream finishes.

**RIAI is not a prompt library and not a static checklist.** It equips the *agent* to inspect context first, surface hidden engineering decisions proportionally to risk, teach in context without lecturing, preserve user agency, and run targeted **post-workstream reviews**.

---

## Core Design at a Glance

- **Three separate systems:** *Engineering Intelligence*, *Project Intelligence*, and *Adaptive Interaction* — see [System Architecture](docs/architecture.md).
- **Invariant engineering quality:** Concept-level communication adapts to the user; security, integrity, reliability, testing honesty, and maintainability never drop.
- **Risk-proportionate guidance:** Low-risk edits stay fast; moderate/high/destructive workstreams get scaled scrutiny and human approval gates.
- **Local-first & zero telemetry:** Works statelessly in a single session; optional local profile stays separate from project context.
- **Agent-agnostic:** Distributed as standard Agent Skills (`SKILL.md` + on-demand `references/`), no required runtime or cloud in v1.0.

---

## Documentation Map

### Tier 1 — Charter & Intent
- [Problem Statement](docs/problem-statement.md)
- [Philosophy & Core Principles](docs/philosophy.md)
- [Personas & Proficiency Levels](docs/personas.md)
- [Glossary](docs/glossary.md)

### Tier 2 — Architecture, Policies & ADRs
- [System Architecture Charter](docs/architecture.md)
- [Autonomy & Decision Boundaries](docs/governance/autonomy-and-boundaries.md)
- [Instruction Precedence & Conflict Policy](docs/governance/instruction-precedence.md)
- [Privacy & Data Governance](docs/privacy-and-data.md)
- Architecture Decision Records:
  - [ADR-0001: Agent-Skills-First Distribution](docs/decisions/0001-agent-skills-first.md)
  - [ADR-0002: No Required Runtime or Cloud Service in v1.0](docs/decisions/0002-no-runtime-in-v1.md)
  - [ADR-0003: Separate User State and Project State](docs/decisions/0003-separate-user-and-project-state.md)
  - [ADR-0004: Adapt Communication, Never Engineering Quality](docs/decisions/0004-adapt-communication-not-quality.md)
  - [ADR-0005: Risk-Proportionate Guidance](docs/decisions/0005-risk-proportionate-guidance.md)
  - [ADR-0006: Post-Workstream Review Model](docs/decisions/0006-post-workstream-review-model.md)

### Tier 3 — Governance & Planning
- [GOVERNANCE.md](GOVERNANCE.md) — decision process & skill maturity lifecycle
- [CONTRIBUTING.md](CONTRIBUTING.md) — how to contribute & Definition of Done
- [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)
- [SECURITY.md](SECURITY.md) — reporting & threat boundaries
- [ROADMAP.md](ROADMAP.md) — **single canonical roadmap**, version map, 18 phases & task tracker
- [CHANGELOG.md](CHANGELOG.md)
- [AGENTS.md](AGENTS.md) — instructions for AI coding agents working in this repo

### Tier 4 — Skill Spec, Risk, Compatibility & Evals
- [Skill Authoring Guide](docs/skill-authoring-guide.md) — Agent Skills spec, 10-part contract & progressive disclosure
- [Skill Template](templates/skill-template/SKILL.md) — copy-ready starter (`references/` rules in [README](templates/skill-template/references/README.md))
- [Risk & Trust Model](docs/risk-and-trust-model.md) — threat matrix, sensitive-domain policy & non-claims
- [Compatibility Policy & Matrix](docs/compatibility.md) — evidence-only agent capability tracking
- [Evaluation Framework](evals/README.md) — 4 rubrics, 4 baseline modes & 7 scenario specs

### Tier 5 — Pre-Implementation Specs (`0.0.3`)
- [Specs Index & Traceability Matrix](docs/specs/README.md)
- [v0.1 PRD](docs/specs/prd-v0.1.md) — user stories, scope, non-goals & release gate
- [v0.1 TRD](docs/specs/trd-v0.1.md) — core skill layout, zero-dependency validators, CI & install commands
- [Skill Manifest JSON Schema](schemas/skill-manifest.schema.json) — Draft 2020-12 normalized metadata schema
- Feature Requirement Specs: [FR Template](docs/specs/features/0000-fr-template.md) · [FR-001](docs/specs/features/FR-001-core-interaction-lifecycle.md) · [FR-002](docs/specs/features/FR-002-risk-calibration-and-gates.md) · [FR-003](docs/specs/features/FR-003-post-workstream-review.md) · [FR-004](docs/specs/features/FR-004-validator-and-ci-pipeline.md)

---

### Core Skill & Validation (`0.1.0` Alpha — In Progress)
- [Core Skill (`right-interaction`)](skills/right-interaction/SKILL.md) — text-only entry point + 4 deep on-demand references ([systems impact & invariants](skills/right-interaction/references/systems-impact-and-invariants.md), [interaction protocol](skills/right-interaction/references/interaction-protocol.md), [risk calibration](skills/right-interaction/references/risk-calibration.md), [post-workstream review](skills/right-interaction/references/post-workstream-review.md))
- Static validators (`Node.js >= 20 LTS`, zero deps): `scripts/validate-skills.mjs`, `scripts/check-links.mjs`, `tests/validators/`, `.github/workflows/validate.yml`

---

## Limitations (Current Phase)

- `skills/right-interaction/` is built (`experimental`) and passes static validation, but **has not yet been evaluated end-to-end against `S01`–`S07` or tagged as `v0.1.0`**.
- Compatibility matrices only list agents and versions that have actually been tested (all currently `Not yet tested`).
- RIAI guidance does not replace formal security audits, legal/compliance reviews, or specialist sign-off on high-impact systems (auth, payments, PII, production infrastructure).

---

## License

[MIT](LICENSE) © 2026 Sarthak2233 (Right Interaction with AI)
