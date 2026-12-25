# Skill Authoring Guide

This guide defines the binding specification for every **Right Interaction with AI (RIAI)** skill (`right-interaction` core and optional domain skills). It aligns with the [Agent Skills specification](https://agentskills.io/specification) while layering RIAI's engineering and interaction invariants on top.

> **Core rule:** A skill is an *operational reasoning protocol*, not a lecture and not a static checklist.

---

## 1. Progressive Disclosure (Three Loading Stages)

Agents manage many installed skills by loading context in three stages—keeping token overhead low and activation sharp.

![Three-stage progressive disclosure funnel showing Discovery frontmatter, Activation SKILL.md under 500 lines, and Execution on-demand references](assets/diagrams/progressive-disclosure.svg)

| Stage | What Loads | Budget Target | Purpose |
|---|---|---|---|
| **1. Discovery** | YAML frontmatter (`name`, `description`) | `~100 tokens` / skill | Decide whether this skill applies |
| **2. Activation** | Full `SKILL.md` body | **`< 500 lines`** *(target `120–250` for domain skills)* | Core workflow, decision rules, silent conditions |
| **3. Execution** | Specific `references/*.md` files | Only the file(s) triggered by the task | Deep trade-offs, patterns, edge cases |

---

## 2. Directory Structure & Naming Rules

Every skill lives inside its own folder under `skills/`:

```text
skills/<skill-slug>/
├── SKILL.md              # Required: YAML frontmatter + operational body
├── references/           # Optional: one-level-deep focused topic guides
│   └── <topic>.md
└── assets/               # Optional: static templates (no secrets or PII)
```

- **No `scripts/` in core v1.0:** Per [SECURITY.md](../SECURITY.md) and [ADR-0002](decisions/0002-no-runtime-in-v1.md), the `right-interaction` core skill stays text-only. Any future domain skill proposing executable scripts requires explicit security review and justification.
- **One-level-deep references:** Keep `references/*.md` directly inside `references/`—do not nest deep directory trees that agents must hunt through.
- **Start from the template:** Copy [templates/skill-template/SKILL.md](../templates/skill-template/SKILL.md) (and [templates/skill-template/references/README.md](../templates/skill-template/references/README.md) when adding references).

---

## 3. YAML Frontmatter Specification

Aligned with the current [Agent Skills specification](https://agentskills.io/specification):

| Field | Required | Constraints | RIAI Usage |
|---|---|---|---|
| **`name`** | **Yes** | `1–64` chars · lowercase `a-z`, `0-9`, `-` only · no leading/trailing `-` · **no consecutive hyphens (`--`)** · **exact match to parent folder name** | Canonical skill slug (e.g., `database-engineering`) |
| **`description`** | **Yes** | `1–1024` chars · non-empty · describe *what* the skill does **and when to activate it** | Primary routing trigger—include explicit non-activation cues where noisy |
| **`license`** | Recommended | License identifier or bundled license reference | `MIT` for repo-authored skills |
| **`compatibility`** | Optional | Max `500` chars · environment constraints if any | Omit unless special requirements exist |
| **`metadata`** | Recommended | String-to-string key/value map | Include `author`, `version`, `maturity`, and `riai-contract: "1.0"` |
| **`allowed-tools`** | Optional *(experimental)* | Space-separated list of pre-approved tools | **Do not set** in core v1.0 or default domain skills; leave tool authorization to the host agent |

### Writing High-Signal `description` Fields

- **Weak:** `"Database tips and best practices."` *(too vague; triggers on irrelevant tasks or misses migrations)*
- **Strong:** `"Evaluate schema design, constraints, transactions, indexing, migrations, and rollback safety. Use when adding or modifying relational schemas, queries, or migrations. Do not activate for trivial UI copy or non-data edits."`

---

## 4. RIAI's Mandatory 10-Part Skill Contract

Every skill body must clearly cover all 10 sections below (use concise bullets—never filler prose):

1. **Purpose** — the single recurring engineering/interaction problem this skill solves.
2. **Activation & Silent Conditions** — exact task signals that trigger the skill *and* explicit conditions where it **must stay silent**.
3. **Inputs** — user intent details and project facts needed before reasoning.
4. **Inspection** — which existing repository files, schemas, boundaries, or conventions to inspect first (never fabricate familiarity).
5. **Reasoning** — key principles, failure modes, and trade-offs scaled to the 4-tier risk model (`low`, `moderate`, `high`, `destructive`).
6. **Interaction** — what to ask (only decision-changing questions), what to explain (adapted per concept state, never lowering rigor), and what requires human approval.
7. **Recommendation** — output pattern (*recommendation → why it fits this project → trade-off/limitation → open decision*).
8. **Validation & Post-Workstream Review** — how to verify honestly and which findings belong in the 4-bucket triage (*must fix now · document/monitor · improve later · not relevant*).
9. **Boundaries** — what the skill must never assume, prescribe dogmatically, or execute without approval (plus specialist-review disclaimers for sensitive domains).
10. **References** — explicit trigger-to-file table pointing to `references/*.md` so agents load only what is needed.

---

## 5. Quality, Precedence & Maturity Rules

- **Respect instruction precedence:** Skills sit at **Layer 5** (or Layer 4 for the core skill) per [Instruction Precedence](governance/instruction-precedence.md)—never claim authority over safety rules, explicit informed user decisions, or repository policies.
- **Invariant engineering standard:** Per [ADR-0004](decisions/0004-adapt-communication-not-quality.md), adapt explanation depth and terminology—never lower security, integrity, reliability, testing honesty, or user agency.
- **Separate evidence from assumptions:** Explicitly label *observed*, *assumed*, *recommended*, and *open decision*.
- **No secrets or PII:** Never put real credentials, tokens, private customer data, or personal profiles in examples, templates, or references.
- **Maturity tracking:** Set `metadata.maturity` to match [GOVERNANCE.md](../GOVERNANCE.md) (`experimental`, `preview`, `stable`, or `deprecated`). Promotion from `preview` → `stable` requires passing the rubrics in [evals/README.md](../evals/README.md) and a tested entry in [compatibility.md](compatibility.md).
- **Avoid overlap:** Check [ROADMAP.md](../ROADMAP.md) §5 and existing skills before proposing a new skill via the [Skill Proposal template](../.github/ISSUE_TEMPLATE/skill-proposal.md).

---

## 6. Authoring & Review Checklist

- [ ] `name` matches parent folder, `1–64` chars, lowercase `a-z`/`0-9`/`-`, no leading/trailing/consecutive hyphens (`--`).
- [ ] `description` is `1–1024` chars and states both *when to activate* and *when to skip*.
- [ ] `SKILL.md` is under `500` lines and links only one-level-deep `references/*.md` files.
- [ ] All 10 contract sections are present, operational, and non-dogmatic.
- [ ] Consistent with [Glossary](glossary.md), [Autonomy & Decision Boundaries](governance/autonomy-and-boundaries.md), and [Risk & Trust Model](risk-and-trust-model.md).
- [ ] Relevant scenarios added or updated in [evals/README.md](../evals/README.md).
- [ ] Passes PR review checklist in [CONTRIBUTING.md](../CONTRIBUTING.md).
