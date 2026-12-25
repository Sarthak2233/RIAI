# Roadmap Summary

> For the detailed 18-phase master blueprint, see [RIGHT_INTERACTION_IMPLEMENTATION_ROADMAP.md](RIGHT_INTERACTION_IMPLEMENTATION_ROADMAP.md).

## Current Phase: Pre-PRD / Governance Foundation (`0.0.1`)

![RIAI release roadmap timeline from 0.0.1 governance foundation through 1.0.0 GA and optional post-1.0 CLI](docs/assets/diagrams/roadmap-timeline.svg)

| Milestone | Target | Focus | Status |
|---|---|---|---|
| **Tiers 1–3: Governance Foundation** | `0.0.1` | Charter, principles, personas, glossary, architecture charter, autonomy & precedence policies, ADRs 0001–0006, privacy policy, repo governance files | **Complete** |
| **Tier 4: Skill Spec & Eval Governance** | `0.0.2` | `docs/skill-authoring-guide.md`, skill template, `docs/risk-and-trust-model.md`, `docs/compatibility.md`, `evals/README.md` + 4 evaluation rubrics | Next |
| **Tier 5: PRD / TRD / Feature Specs** | `0.0.3` | v0.1 PRD, TRD (schemas & CI validators), and bounded Feature Requirement Specs | Planned |
| **Core Skill Alpha** | `0.1.0` | `skills/right-interaction/` (text-only), static CI validators, baseline walkthrough evals | Planned |
| **Adaptive & Project Context** | `0.2.0–0.4.0` | Refined adaptive communication, optional local user profile, separate project context | Planned |
| **Initial Domain Library** | `0.5.0–0.7.0` | Engineering review, architecture, database, security, distributed systems, testing, performance, product workflows | Planned |
| **Compatibility & Beta Hardening** | `0.8.0–0.9.0` | Real-project dogfooding, tested compatibility matrix, public beta polish | Planned |
| **General Availability** | `1.0.0` | Stable core skill + evaluated domain library, zero required runtime/telemetry | Planned |
| **Post-v1.0 Expansion** | `>1.0.0` | Evaluate optional runtime/CLI *only* if proven tooling gaps justify it | Deferred |

---

## Guiding Scope Rule

Do not advance to drafting many domain skills until the core `right-interaction` skill and evaluation rubrics prove that the central interaction lifecycle improves decision quality without creating unnecessary friction.
