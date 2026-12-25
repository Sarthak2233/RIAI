---
name: example-skill-name
description: Concise summary of what engineering or interaction problem this skill addresses and exact task signals that activate it. Do not activate for unrelated low-risk edits.
license: MIT
metadata:
  author: Sarthak2233
  version: "0.1.0"
  maturity: experimental
  riai-contract: "1.0"
---

# Example Skill Name

> Replace this placeholder with a crisp, operational skill following [docs/skill-authoring-guide.md](../../docs/skill-authoring-guide.md). Keep `SKILL.md` under 500 lines and move deep reference material into `references/`.

## 1. Purpose

State the single recurring problem this skill solves in 1–3 lines.

## 2. Activation & Silent Conditions

**Activate when:**
- [Concrete task signal 1]
- [Concrete task signal 2]

**Stay silent when:**
- [Low-risk or unrelated edit where invoking this skill adds noise]

## 3. Inputs

- Desired user outcome (separated from proposed implementation).
- Relevant constraints, scale assumptions, or existing decisions.

## 4. Inspection

Inspect before recommending (label anything uninspectable as *assumed*):
- [Existing modules, boundaries, or conventions to read]
- [Schemas, configs, tests, or operational files to check]

## 5. Reasoning

Scale analysis strictly to the 4-tier risk model (`low`, `moderate`, `high`, `destructive`):
- [Core invariant or failure mode 1]
- [Core trade-off 2 and trigger for choosing the simpler option]

## 6. Interaction

- Ask only questions whose answers materially change the design.
- Match explanation depth to demonstrated concept understanding without lowering rigor.
- Pause for explicit human approval on `high` / `destructive` actions and major architectural commitments.

## 7. Recommendation

Frame material guidance as:
1. **Recommendation** (default project-fit option)
2. **Why it fits this project** (*observed* facts)
3. **Key trade-off or limitation** (*assumed* risks noted explicitly)
4. **Open decision** (what the human needs to approve, if anything)

## 8. Validation & Post-Workstream Review

- Report what was actually run, passed, failed, and **not** verified.
- For `moderate`+ changes, triage residual findings into:
  - **Must fix now** · **Document / monitor** · **Improve later** · **Not relevant (omit silently)**

## 9. Boundaries

- Never lower engineering standards based on user proficiency.
- Never claim compliance, security certification, or unexecuted verification.
- Never override higher-priority safety rules, informed human choices, or repo policies.
- Note specialist review needs for sensitive domains (auth, payments, PII, prod infra).

## 10. References (Load Only On Demand)

| Condition | Load |
|---|---|
| [Specific sub-topic or high-risk trigger] | `references/<topic>.md` |
