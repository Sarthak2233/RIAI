# System Architecture Charter

This document defines RIAI's system boundaries before any PRD, TRD, or skill specification is authored. It stays intentionally independent of any single AI coding agent.

---

## Three-System Architecture

RIAI separates three responsibilities that must cooperate without collapsing into one another:

![RIAI three-system architecture showing core entry point, Engineering Intelligence, Project Intelligence, Adaptive Interaction, progressive disclosure, and lifecycle](assets/diagrams/system-architecture.svg)

### 1. Engineering Intelligence
- **Owns:** Engineering principles, hidden-decision triggers, review methods, trade-off framing, and domain knowledge.
- **Does not own:** User proficiency assumptions or facts about a specific repository.

### 2. Project Intelligence
- **Owns:** Inspecting modules, frameworks, conventions, data models, auth models, tests, and deployment constraints; separating *observed* facts from *assumed* details.
- **Does not own:** Personal user preferences or abstract best practices ungrounded in the codebase.

### 3. Adaptive Interaction
- **Owns:** Inferring concept-level understanding from valid evidence, tuning vocabulary/depth/examples, and honoring user overrides.
- **Does not own:** Changing engineering standards, authorizing risky actions, or assuming facts about the codebase.

---

## Skill Layering & Progressive Disclosure

- **Core skill (`right-interaction`):** Single mandatory entry point containing operating principles, lifecycle, risk calibration, and adaptive communication rules. It stays concise and text-only in v1.0.
- **Domain skills (optional):** Focused packages (e.g., `software-architecture`, `database-engineering`, `security-engineering`, `distributed-systems`, `testing-and-quality`, `performance-and-scalability`, `product-and-user-workflows`, `engineering-review`) activated only when domain and risk signals justify them.
- **Supporting references (`references/`):** Loaded on demand rather than stuffed into `SKILL.md`, keeping token usage and latency proportional to task risk.

---

## State Separation: User vs. Project

| Dimension | User Interaction Profile | Project Context |
|---|---|---|
| **Represents** | The human's demonstrated understanding & communication preferences | The repository's architecture, conventions, constraints, and known debt |
| **Default location** | `~/.config/right-interaction/profile.json` (or explicit local override) | `.right-interaction/project-context.md` (or `project.json`) |
| **Git-committed by default?** | **No** (personal, local-only) | **Optional** (team-shareable when sanitized) |
| **Contains secrets/PII?** | **Never** | **Never** |
| **Required for v0.1–v0.2?** | **No** — must work statelessly in a single session | **No** — inferred via live repo inspection |

See [ADR-0003](decisions/0003-separate-user-and-project-state.md) and [Privacy & Data Governance](privacy-and-data.md).

---

## The 10-Step Interaction Lifecycle

![Ten-step RIAI interaction lifecycle grouped into Discover, Decide, Execute, and Review and Learn phases](assets/diagrams/interaction-lifecycle.svg)

1. **Understand intent** — separate desired outcome from proposed mechanism.
2. **Inspect project context** — check only relevant files and conventions before recommending.
3. **Identify hidden considerations** — select only concerns that apply to this task.
4. **Assess uncertainty and risk** — assign a risk tier (`low`, `moderate`, `high`, `destructive`).
5. **Decide action mode** — proceed, ask a focused question, present options, recommend a default, or challenge a risky instruction.
6. **Explain at the right level** — recommendation → why it fits this project → trade-off → decision needed.
7. **Implement within agreed boundaries** — minimal, convention-aligned diff without silent scope expansion.
8. **Validate honestly** — report what ran, passed, failed, and was not verified.
9. **Review the workstream** — targeted post-workstream review classifying findings by urgency.
10. **Update learning evidence carefully** — only when durable profile access exists and real evidence appeared.

---

## No Required Runtime or Cloud in v1.0

RIAI distributes portable skill files consumable via existing Agent Skills mechanisms. No remote server, database, or custom runtime is required in v1.0 (see [ADR-0001](decisions/0001-agent-skills-first.md) and [ADR-0002](decisions/0002-no-runtime-in-v1.md)).

---

## Related Documents

- [Autonomy & Decision Boundaries](governance/autonomy-and-boundaries.md)
- [Instruction Precedence & Conflict Policy](governance/instruction-precedence.md)
- [Privacy & Data Governance](privacy-and-data.md)
- [ADRs](decisions/0001-agent-skills-first.md)
