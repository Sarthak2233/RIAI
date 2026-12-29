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
| **Interaction Event Log** | Local, privacy-minimized JSONL log (`events.jsonl`) storing rolling metadata-only profile updates (`~30` days / `500` lines / `256 KB`, zero transcripts/secrets/PII) to power undo history, on-demand digests, and future optional notifications ([ADR-0008](decisions/0008-interaction-event-log-and-optional-notifications.md)). |
| **Interaction Lifecycle** | The 10-step operational loop governing how an RIAI-enabled agent moves from understanding intent to post-workstream review. |
| **Maturity Label** | Per-skill status tag: `experimental`, `preview`, `stable`, or `deprecated`. Independent of the overall repository version. |
| **On-Demand Digest** | User-requested in-chat evaluation summarizing cross-project growth, stepped-down blind spots, pinned checks, and next focus from layered profiles and `events.jsonl` (zero background daemon in v1.0). |
| **Pinned User Edit** | A concept entry in `profile.json` marked `"source": "user"` so autonomous agent updates cannot silently overwrite manual user judgment. |
| **Post-Workstream Review** | A targeted, risk-proportionate evaluation after a meaningful implementation finishes, classifying findings as *must fix*, *should document/monitor*, *could improve later*, or *not relevant*. |
| **Progressive Disclosure** | Loading concise skill entry instructions first and fetching detailed supporting reference files only when task signals require them—minimizing token cost and friction. |
| **Project Context** | Facts about the *software project* (architecture, runtime, data model, conventions, constraints, known debt), stored separately from user profiles. May be committed to Git. |
| **Project Intelligence** | One of the three core systems. Governs how an agent inspects a repository before making recommendations and separates observed facts from assumptions. |
| **Project Key** | Deterministic slug (`<sanitized-folder-slug>-<8-char-sha256-of-canonical-path>`) used to scope per-project personal profiles under the OS config dir without leaking raw paths or colliding on folder names. |
| **Risk Tier** | Task classification (`low`, `moderate`, `high`, or `destructive`) determined by user impact, security/privacy sensitivity, data loss potential, reversibility, and system scope—never by user proficiency. |
| **Skill** | A portable, agent-compatible instruction package (`SKILL.md` + optional supporting `references/` and `assets/`) representing RIAI's distribution unit. |
| **User Interaction Profile** | Optional, local-only, layered user-controlled record (global portable concepts + per-project repo familiarity) of qualitative evidence states and communication preferences. Never committed to Git ([ADR-0007](decisions/0007-layered-local-profiles-and-guarded-updates.md)). |
| **Workstream** | A coherent unit of development work implementing, changing, or refactoring a meaningful capability (e.g., auth flow, migration, caching layer, API endpoint). |
