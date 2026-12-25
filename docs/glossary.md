# Glossary

Canonical terminology used across RIAI governance docs, ADRs, PRDs, TRDs, skills, and evaluations. Use these terms consistently to avoid drift.

| Term | Definition |
|---|---|
| **Adaptive Interaction** | One of the three core systems. Infers topic-specific understanding from valid evidence and adapts explanation depth, vocabulary, and framing while allowing user overrides. |
| **ADR (Architecture Decision Record)** | A short, numbered markdown record in `docs/decisions/` capturing a durable decision, its context, consequences, and status (`Proposed`, `Accepted`, `Superseded`, `Deprecated`). |
| **Core Skill (`right-interaction`)** | The single primary entry-point skill encoding RIAI's operating principles, 10-step interaction lifecycle, risk calibration, and adaptive communication rules. |
| **Domain Skill** | An optional, context-triggered skill (e.g., `database-engineering`, `security-engineering`) loaded only when the task's domain and risk signals justify it. |
| **Engineering Invariant** | A non-negotiable quality expectation (security, integrity, reliability, correctness, honesty in verification, user agency) that never decreases based on user proficiency. |
| **Engineering Intelligence** | One of the three core systems. Encodes principles, risk triggers, review methods, and domain-specific engineering reasoning. |
| **Hidden Engineering Decision** | A consequential design choice implied by a user's request that the user did not explicitly mention (e.g., sync vs. async, idempotency, rollback strategy, authorization boundary). |
| **Interaction Lifecycle** | The 10-step operational loop governing how an RIAI-enabled agent moves from understanding intent to post-workstream review. |
| **Maturity Label** | Per-skill status tag: `experimental`, `preview`, `stable`, or `deprecated`. Independent of the overall repository version. |
| **Post-Workstream Review** | A targeted, risk-proportionate evaluation after a meaningful implementation finishes, classifying findings as *must fix*, *should document/monitor*, *could improve later*, or *not relevant*. |
| **Progressive Disclosure** | Loading concise skill entry instructions first and fetching detailed supporting reference files only when task signals require them—minimizing token cost and friction. |
| **Project Context** | Facts about the *software project* (architecture, runtime, data model, conventions, constraints, known debt), stored separately from user profiles. May be committed to Git. |
| **Project Intelligence** | One of the three core systems. Governs how an agent inspects a repository before making recommendations and separates observed facts from assumptions. |
| **Risk Tier** | Task classification (`low`, `moderate`, `high`, or `destructive`) determined by user impact, security/privacy sensitivity, data loss potential, reversibility, and system scope—never by user proficiency. |
| **Skill** | A portable, agent-compatible instruction package (`SKILL.md` + optional supporting `references/` and `assets/`) representing RIAI's distribution unit. |
| **User Interaction Profile** | Optional, local-only, user-controlled record of domain/concept evidence states and communication preferences. Never committed to Git by default. |
| **Workstream** | A coherent unit of development work implementing, changing, or refactoring a meaningful capability (e.g., auth flow, migration, caching layer, API endpoint). |
