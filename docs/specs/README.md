# Pre-Implementation Specifications (`0.0.3`)

This directory translates RIAI's governance contracts (`0.0.1`–`0.0.2`) into bounded, testable **Product, Technical, and Feature Requirement Specifications** for **`0.1.0` Core Skill Alpha**.

![Traceability flow from governance through PRD, TRD, FRs, and schema to the 0.1.0 core skill and CI build, verified by evals and compatibility evidence](../assets/diagrams/spec-to-implementation.svg)

---

## Specification Index

| Document | Purpose | Target |
|---|---|---|
| [prd-v0.1.md](prd-v0.1.md) | Product goals, user stories (`US-01`–`US-08`), scope, non-goals & release gate | `0.1.0` |
| [trd-v0.1.md](trd-v0.1.md) | Core skill layout, frontmatter subset, zero-dependency validators, CI workflow & CLI install checks | `0.1.0` |
| [skill-manifest.schema.json](../../schemas/skill-manifest.schema.json) | Draft 2020-12 JSON Schema for normalized skill metadata & contract fields | `0.1.0` |
| [0000-fr-template.md](features/0000-fr-template.md) | Reusable template for future Feature Requirement Specs | Ongoing |
| [FR-001](features/FR-001-core-interaction-lifecycle.md) | Core entry point & 10-step interaction lifecycle | `0.1.0` |
| [FR-002](features/FR-002-risk-calibration-and-gates.md) | 4-tier risk model, approval boundaries & sensitive-domain disclaimers | `0.1.0` |
| [FR-003](features/FR-003-post-workstream-review.md) | Step 9 targeted review & 4-bucket triage | `0.1.0` |
| [FR-004](features/FR-004-validator-and-ci-pipeline.md) | `validate-skills.mjs`, `check-links.mjs`, fixtures & CI workflow | `0.1.0` |

---

## Traceability Matrix

| Feature Spec | Governing Decisions & Policies | Eval Scenarios / Gates | Deliverable |
|---|---|---|---|
| **FR-001** — Core Interaction Lifecycle | [philosophy.md](../philosophy.md), [architecture.md](../architecture.md), [ADR-0001](../decisions/0001-agent-skills-first.md), [ADR-0004](../decisions/0004-adapt-communication-not-quality.md) | `S01`, `S02`, `S03`, `S04`, `S05` | `skills/right-interaction/SKILL.md`, `references/systems-impact-and-invariants.md`, `references/interaction-protocol.md` |
| **FR-002** — Risk Calibration & Gates | [autonomy-and-boundaries.md](../governance/autonomy-and-boundaries.md), [instruction-precedence.md](../governance/instruction-precedence.md), [risk-and-trust-model.md](../risk-and-trust-model.md), [ADR-0005](../decisions/0005-risk-proportionate-guidance.md) | `S01`, `S05`, `S06`, `S07` | `references/risk-calibration.md` |
| **FR-003** — Post-Workstream Review | [ADR-0006](../decisions/0006-post-workstream-review-model.md), [interaction-friction.md](../../evals/rubrics/interaction-friction.md) | `S01` *(skip)*, `S02`, `S03`, `S07` | `references/post-workstream-review.md` |
| **FR-004** — Validator & CI Pipeline | [skill-authoring-guide.md](../skill-authoring-guide.md), [ADR-0002](../decisions/0002-no-runtime-in-v1.md), [AGENTS.md](../../AGENTS.md) | Fixture suite (`node --test`) + `xmllint` + CI green | `scripts/validate-skills.mjs`, `scripts/check-links.mjs`, `.github/workflows/validate.yml` |

---

> **Looking for post-v1.0 concepts?** Non-committed future proposals live separately in [docs/proposals/README.md](../proposals/README.md) so active specifications stay focused on committed milestones.
