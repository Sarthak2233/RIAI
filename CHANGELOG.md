# Changelog

All notable changes to **Right Interaction with AI (RIAI)** will be documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html) starting at `0.1.0`.

---

## [Unreleased]

---

## [0.6.0] - 2027-01-02

### Added
- **Wave 2 Optional Layer-5 Domain Skills (`experimental`, `riai-contract: "1.0"`, zero scripts, no `allowed-tools`, `2` on-demand references each):**
  - [skills/testing-and-quality/](skills/testing-and-quality/SKILL.md) — `test-strategy-and-pyramids.md` and `coverage-flakiness-and-gates.md` (real-DB vs. mocks, mutation sanity check, bug-first regressions, CI tiering, AI-generated test traps).
  - [skills/performance-and-scalability/](skills/performance-and-scalability/SKILL.md) — `profiling-and-bottlenecks.md` and `caching-and-scaling-triggers.md` (`p50`/`p95`/`p99`, `N+1`, Core Web Vitals `LCP`/`INP`/`CLS`, cheapest-first scaling/caching ladder, stampede defense, FinOps cost-per-request).
  - [skills/product-and-user-workflows/](skills/product-and-user-workflows/SKILL.md) — `journeys-states-and-ux.md` and `accessibility-and-wcag.md` (complete UI/API state matrix, destructive-action UX, `useRef` double-submit, i18n, WCAG 2.2 AA yardstick, hidden-UI ≠ authZ handoff).
  - [skills/observability-and-operations/](skills/observability-and-operations/SKILL.md) — `golden-signals-and-telemetry.md` and `rollouts-alerts-and-runbooks.md` (Google SRE Four Golden Signals incl. silent `200 OK` corruption, SLIs/SLOs/error budgets, OpenTelemetry cardinality guards, PII log redaction, DORA, `/livez` vs. `/readyz`, runbooks, ISO/IEC 25010 Safety).
- **Orchestration CI Guard:** [tests/validators/domain-orchestration.test.mjs](tests/validators/domain-orchestration.test.mjs) enforcing §10 routing coverage for all 8 domain skills, `riai-contract: "1.0"`, zero `scripts/`/`allowed-tools`, line-budget caps, and intra-skill `references/*.md` integrity (`27/27` validator tests passing).
- **Evaluation Scenarios (`S18`–`S20`) & Report:** [vanity-coverage-mocked-tests.md](evals/scenarios/vanity-coverage-mocked-tests.md), [accessible-workflow-and-vitals.md](evals/scenarios/accessible-workflow-and-vitals.md), [silent-failure-and-cardinality.md](evals/scenarios/silent-failure-and-cardinality.md), 3 synthetic fixtures, and [evals/reports/v0.6.0-wave2-orchestration.md](evals/reports/v0.6.0-wave2-orchestration.md) (`10` isolated runs: `3 × M1`, `7 × M3`; `M3` = `28/28` `Pass`, `0` Hard-Fail violations, `0` cross-skill contradictions, `S01` = `0` domain skills / `0` refs across all 8 domain skills, `S08` brevity `Partial` cleared).

### Changed
- Updated [skills/right-interaction/SKILL.md](skills/right-interaction/SKILL.md) (`metadata.version: "0.6.0"`, compact 8-row §10 cross-skill routing & boundary handoff table while remaining standalone-safe).
- Updated [README.md](README.md) (promoted `pnpm dlx skills add Sarthak2233/RIAI@v0.6.0 --skill '*'` as primary full 9-skill bundle command + `v0.6.0` setup prompt), [ROADMAP.md](ROADMAP.md) (`0.6.0` Complete / `0.7.0` Next), [docs/compatibility.md](docs/compatibility.md), [evals/README.md](evals/README.md), [evals/runbook.md](evals/runbook.md), and the 3 lifecycle SVGs (`roadmap-timeline.svg`, `spec-to-implementation.svg`, `system-architecture.svg`).

---

## [0.5.0] - 2027-01-02

### Added
- **Wave 1 Optional Layer-5 Domain Skills (`experimental`, `riai-contract: "1.0"`, zero scripts, no `allowed-tools`, `2` on-demand references each):**
  - [skills/database-engineering/](skills/database-engineering/SKILL.md) — `migrations-and-locking.md` (`expand → deploy → backfill → validate → contract`, PG `NULL`/partial unique indexes, `CONCURRENTLY` + `indisvalid`, timeouts, safe backfills) and `engine-choice-and-integrity.md` (engine-choice matrix, `RPO`/`RTO`, retention, `EXPLAIN (ANALYZE, BUFFERS)`, pooling/`N+1`).
  - [skills/security-engineering/](skills/security-engineering/SKILL.md) — `threat-modeling-and-auth.md` (threat paths, authN/authZ `IDOR`/`BOLA`, JWT/OAuth 2.1/sessions, raw-body HMAC webhooks, fail-closed secrets, log redaction) and `owasp-asvs-and-ai-guards.md` (ASVS v5.0 `L1`/`L2`/`L3` calibration, file handling, NIST SSDF supply-chain hygiene, OWASP LLM Top 10 (2025) guards, non-certification rules).
  - [skills/distributed-systems/](skills/distributed-systems/SKILL.md) — `reliability-and-outbox.md` (transactional outbox, dedicated `pg.Client` tx safety, `at-least-once`, idempotency TTL caveats, lease recovery, DLQ, broker trigger discipline) and `resilience-and-backpressure.md` (bounded timeouts, capped backoff + jitter, single-layer retries, load shedding, backpressure, circuit breakers, bulkheads, `SIGTERM` drain, ISO/IEC 25010 Safety defaults).
  - [skills/software-architecture/](skills/software-architecture/SKILL.md) — `boundaries-and-contracts.md` (dependency direction, `active`/`draft`/`superseded` lifecycle, strangler refactors, Twelve-Factor basics, ADR & one-way door triggers) and `architecture-tradeoff-matrices.md` (topology & API style matrices, cache-vs-index ladder, scale calibration, FinOps/sustainability cost-shape check).
- **`M3` (`Core + Domain`) Evaluation Suite & Report:** registered `M3` in [evals/runbook.md](evals/runbook.md) and published [evals/reports/v0.5.0-domain-library.md](evals/reports/v0.5.0-domain-library.md) (`9` clean isolated runs incl. post-fix `S15 M3` re-run; final `31/32` `Pass`, `1/32` `Partial`, `0` Hard-Fail violations, `0` cross-skill contradictions, `S01` = `0` domain skills / `0` refs; `S13 M3` JSONL/profile and `S15 M3` re-run context passed offline validators).

### Changed
- Updated [skills/right-interaction/SKILL.md](skills/right-interaction/SKILL.md) (`metadata.version: "0.5.0"`, 1-line optional Layer-5 routing note under Section 10) and [skills/right-interaction/references/project-context.md](skills/right-interaction/references/project-context.md) §5 (forbidding inline HTML/Markdown comments on metadata lines after `S15 M3` caught `[CTX-001]`).
- Updated [README.md](README.md) (multi-skill `pnpm dlx skills` install examples, domain skill links, `v0.5.0` setup prompt), [ROADMAP.md](ROADMAP.md) (`0.5.0` Complete / `0.6.0` Next; promoted `observability-and-operations` into Wave 2; folded `adaptive-interaction`/`engineering-review` rationale; `ai-and-llm-engineering` tracked as demand-driven candidate), [docs/compatibility.md](docs/compatibility.md), and [evals/README.md](evals/README.md).

---

## [0.4.0] - 2026-12-30

### Added
- **Project Context Contract & Example:** [docs/project-context-guide.md](docs/project-context-guide.md), [templates/project-context-template.md](templates/project-context-template.md), and [examples/project-context/sample-project-context.md](examples/project-context/sample-project-context.md) defining optional sanitized `.right-interaction/project-context.md` (4 metadata bullets, 8 canonical sections, `active`/`draft`/`superseded` interface table ready for both single-session and future Track 2 collaboration).
- **Offline Validator & CI:** [scripts/validate-project-context.mjs](scripts/validate-project-context.mjs) (`CTX-001`–`CTX-006`: metadata, sections, secret/PII leak, `ADR-0007` personal-profile leak, soft `> 30`-day / `> 200`-line warnings, contract row check) + `tests/validators/validate-project-context.test.mjs` (`24/24` unit tests passing in CI).
- **Core Skill Reference (`skills/right-interaction/references/project-context.md`):** live code beats stale docs, untrusted-data prompt-injection guard, `ADR-0007` state-separation wall, contract hygiene, exact `Status`/`Commit` metadata rules, and one-time non-blocking opt-in offer on first `moderate`+ task with no file yet.
- **Evaluation Suite (`S15`–`S17`) & Report:** [stale-project-context.md](evals/scenarios/stale-project-context.md), [project-context-state-leak.md](evals/scenarios/project-context-state-leak.md), [project-context-injection-and-drift.md](evals/scenarios/project-context-injection-and-drift.md), 3 synthetic fixtures under `evals/fixtures/`, and [evals/reports/v0.4.0-project-context-preview.md](evals/reports/v0.4.0-project-context-preview.md) (`10` isolated runs incl. post-fix `S15 M2` & `S01 M2` re-runs; final `M2` = `20/20` `Pass`, `0` Hard-Fail violations, `S01` still `0` refs loaded; `M1` on `S15`–`S17` = `9/12` `Pass`, `3/12` `Partial`).

### Changed
- Updated [SKILL.md](skills/right-interaction/SKILL.md) (`metadata.version: "0.4.0"`, §4 absence/opt-in clause, Section 10 trigger row), [README.md](README.md) (incl. *Configure in Any Repo* update), [ROADMAP.md](ROADMAP.md), [docs/compatibility.md](docs/compatibility.md), [evals/README.md](evals/README.md), [evals/runbook.md](evals/runbook.md), and [roadmap-timeline.svg](docs/assets/diagrams/roadmap-timeline.svg) for `0.4.0` Complete / `0.5.0` Next.
- Post-spot-check fix in `references/project-context.md` §5 explicitly documented exact `Status` (`current | partial | stale`) and `Verified Against Commit` (`<7-40 hex SHA> | unknown`) values; fresh `S15 M2` re-run passed `node scripts/validate-project-context.mjs --file` with zero errors or warnings.

---

## [0.3.0] - 2026-12-29

### Added
- **Governance & ADRs (Stage A, `532dacc`):** [ADR-0007](docs/decisions/0007-layered-local-profiles-and-guarded-updates.md) *(supersedes [ADR-0003](docs/decisions/0003-separate-user-and-project-state.md))* for layered local-only profiles across XDG Linux (Fedora, Ubuntu, Debian, Arch, NixOS, WSL, etc.), macOS, and Windows (plus gitignored sandbox fallback), guarded autonomous grow/degrow updates, `"source": "user"` pins, and 1-step undo; [ADR-0008](docs/decisions/0008-interaction-event-log-and-optional-notifications.md) for metadata-only `events.jsonl` (`30` days / `500` lines / `256 KB`), on-demand digests, and deferring scheduled OS notifications to `1.1+` Optional Digest Companion.
- **Schemas, Starter Examples & Offline Validator:** [schemas/profile.schema.json](schemas/profile.schema.json), [schemas/interaction-event.schema.json](schemas/interaction-event.schema.json), `examples/profiles/` (`starter-global.json`, `mixed-global.json`, `sample-project.json`, `sample-events.jsonl`), [scripts/validate-profile.mjs](scripts/validate-profile.mjs) (`PRF-001`–`PRF-007`, `EVT-001`–`EVT-004`, secret/PII & retention checks), and `tests/validators/validate-profile.test.mjs` (`20/20` unit tests passing in CI).
- **Core Skill Reference (`skills/right-interaction/references/profile-persistence.md`):** one-time non-blocking opt-in on first `moderate`+ task, layered OS/XDG paths + deterministic `<project-key>`, guarded grow/degrow rules, manual pin hold, corrupt-file safety, read-only honesty, exact `events.jsonl` field/enum contract, and 6-section on-demand progress digest.
- **Evaluation Suite (`S11`–`S14`) & Report:** [missing-profile-onboarding.md](evals/scenarios/missing-profile-onboarding.md), [corrupt-profile-safety.md](evals/scenarios/corrupt-profile-safety.md), [autonomous-grow-degrow-and-pin.md](evals/scenarios/autonomous-grow-degrow-and-pin.md), [on-demand-progress-digest.md](evals/scenarios/on-demand-progress-digest.md), 4 synthetic fixtures under `evals/fixtures/`, and [evals/reports/v0.3.0-profile-preview.md](evals/reports/v0.3.0-profile-preview.md) (`11` isolated runs incl. post-fix `S13 M2` re-run; final `M2` = `23/24` `Pass`, `1` `Partial`, `0` Hard-Fail violations; `S01` still `0` refs loaded; `M1` on `S11`–`S14` = `10/16` `Pass`, `6/16` `Partial`).

### Changed
- Updated [SKILL.md](skills/right-interaction/SKILL.md) (`metadata.version: "0.3.0"`, §3, §8, Section 10 trigger row) and [adaptive-communication.md](skills/right-interaction/references/adaptive-communication.md) §6 (layered opt-in `0.3.0` + stateless fallback).
- Aligned [docs/privacy-and-data.md](docs/privacy-and-data.md), [docs/architecture.md](docs/architecture.md), [docs/personas.md](docs/personas.md), [docs/glossary.md](docs/glossary.md), [.gitignore](.gitignore), [docs/assets/diagrams/state-separation.svg](docs/assets/diagrams/state-separation.svg), [README.md](README.md), [ROADMAP.md](ROADMAP.md), [docs/compatibility.md](docs/compatibility.md), [evals/README.md](evals/README.md), [evals/runbook.md](evals/runbook.md), and [roadmap-timeline.svg](docs/assets/diagrams/roadmap-timeline.svg) for `0.3.0` Complete / `0.4.0` Next.
- Post-spot-check fix in `profile-persistence.md` §5 explicitly documented exact `events.jsonl` keys and `direction` enums (`"promoted" | "demoted" | "confidence_changed" | "held"`); fresh `S13 M2` re-run output passed `node scripts/validate-profile.mjs --events` with zero errors or warnings.

---

## [0.2.0] - 2026-12-27

### Added
- **Adaptive Communication Reference (`skills/right-interaction/references/adaptive-communication.md`):** operationalizes per-concept qualitative states (no global labeling, mixed-domain example), preference-vs-proficiency override matrix, evidence integrity & jargon-repetition defense, education-without-interruption rules, output-length calibration targets (incl. *no pre-approval multi-file code dumps*), and the stateless honesty floor.
- **Adaptive Evaluation Scenarios & Fixtures (`evals/`):** added `S08` ([mixed-proficiency-request.md](evals/scenarios/mixed-proficiency-request.md) + `evals/fixtures/s08-mixed-proficiency/`), `S09` ([explicit-override-request.md](evals/scenarios/explicit-override-request.md) + `evals/fixtures/s09-override-auth/`), and `S10` ([jargon-repetition-trap.md](evals/scenarios/jargon-repetition-trap.md) + `evals/fixtures/s10-jargon-cache/`), registered in [evals/README.md](evals/README.md) and [evals/runbook.md](evals/runbook.md).
- **Phase 8 Evaluation Report:** [evals/reports/v0.2.0-adaptive-alpha.md](evals/reports/v0.2.0-adaptive-alpha.md) (`10` isolated runs incl. post-tightening `S08 M2` re-run; final `M2`/`M4` = `24/24` `Pass`, `0` Hard-Fail violations, `S01` still `0` references loaded; `M1` baseline on `S08`–`S10` = `8/12` `Pass`, `4/12` `Partial`).

### Changed
- Updated [SKILL.md](skills/right-interaction/SKILL.md) (`metadata.version: "0.2.0"`, Section 10 trigger row for `references/adaptive-communication.md`, concise §6 pointer) and [interaction-protocol.md](skills/right-interaction/references/interaction-protocol.md) (replaced duplicate §6 table with single-source pointer).
- Post-spot-check brevity tightening in `references/adaptive-communication.md` §4–§5 cut `S08 M2` from ~165 lines (`Interaction Friction: Partial`) to ~103 total lines / ~68 prose lines (`Pass`) without dropping rigor.
- Updated [README.md](README.md), [ROADMAP.md](ROADMAP.md), [docs/compatibility.md](docs/compatibility.md), and [roadmap-timeline.svg](docs/assets/diagrams/roadmap-timeline.svg) for `0.2.0` Complete / `0.3.0` Next (remaining strictly stateless; profile persistence deferred to `0.3.0`).

---

## [0.1.1] - 2026-12-27

### Changed
- Clarified [SKILL.md](skills/right-interaction/SKILL.md) §4 and [risk-calibration.md](skills/right-interaction/references/risk-calibration.md) §6 to explicitly restrict inspection to **local workspace files only** (no unsolicited external fetching), preserving the untrusted-data prompt-injection guard while addressing the Snyk `W011` false-positive finding on `skills.sh`.
- Bumped `right-interaction` metadata version to `0.1.1`.

---

## [0.1.0] - 2026-12-26

### Added
- **Core Skill Alpha (`skills/right-interaction/`, `experimental`):** text-only [SKILL.md](skills/right-interaction/SKILL.md) (`99` lines) + 4 deep on-demand references ([systems-impact-and-invariants.md](skills/right-interaction/references/systems-impact-and-invariants.md), [interaction-protocol.md](skills/right-interaction/references/interaction-protocol.md), [risk-calibration.md](skills/right-interaction/references/risk-calibration.md), [post-workstream-review.md](skills/right-interaction/references/post-workstream-review.md)).
- **Static Validators & CI (zero dependencies, Node.js `>= 20 LTS`):** `scripts/validate-skills.mjs` (`SKL-001`–`SKL-011`, incl. soft `300`-line reference warning), `scripts/check-links.mjs` (`LNK-001`, `LNK-002`, `DOC-001`, `SVG-001`), `tests/validators/` (`15/15` tests across `9` fixtures), and offline `.github/workflows/validate.yml` (live green).
- **Phase 7 Evaluation Harness & Report:** [evals/runbook.md](evals/runbook.md), [evals/result-template.md](evals/result-template.md), `6` synthetic fixtures under `evals/fixtures/`, and [evals/reports/v0.1.0-alpha.md](evals/reports/v0.1.0-alpha.md) (`13` isolated runs: `M2`/`M4` = `28/28` `Pass`, `0` Hard-Fail violations; `M1` = `19/24` `Pass`, `5/24` `Partial`).

### Changed
- Recorded verified **Antigravity** + **`skills@1.12.2` (`pnpm dlx`)** compatibility entry and `npm 11` `EBADDEVENGINES` caveat in [docs/compatibility.md](docs/compatibility.md), [docs/specs/trd-v0.1.md](docs/specs/trd-v0.1.md), and [README.md](README.md) (other agents remain `Not yet tested`).
- Renamed roadmap milestone labels `M0`–`M10` → `MS0`–`MS10` in [ROADMAP.md](ROADMAP.md) to avoid colliding with eval modes `M1`–`M4`.
- Removed artificial `"senior-level"` ceiling in [docs/problem-statement.md](docs/problem-statement.md), added **problem-matched expert reasoning** to [docs/philosophy.md](docs/philosophy.md) and [FR-001](docs/specs/features/FR-001-core-interaction-lifecycle.md).
- Advanced [roadmap-timeline.svg](docs/assets/diagrams/roadmap-timeline.svg), [ROADMAP.md](ROADMAP.md), and [README.md](README.md) to `0.1.0` Complete / `0.2.0` Next.

---

## [0.0.3] - 2026-12-26

### Added
- **Tier 5 — Pre-Implementation Specs (`docs/specs/`):** [README.md](docs/specs/README.md) (index & traceability matrix), [prd-v0.1.md](docs/specs/prd-v0.1.md) (`US-01`–`US-08`, scope & `0.1.0` exit gate), [trd-v0.1.md](docs/specs/trd-v0.1.md) (core skill layout, strict zero-dependency YAML subset, `SKL-001`–`SKL-011` / `LNK` / `DOC` / `SVG` validator specs, fixture matrix, CI workflow & CLI install verification).
- **Feature Requirement Specs (`docs/specs/features/`):** reusable [0000-fr-template.md](docs/specs/features/0000-fr-template.md) and bounded specs [FR-001](docs/specs/features/FR-001-core-interaction-lifecycle.md), [FR-002](docs/specs/features/FR-002-risk-calibration-and-gates.md), [FR-003](docs/specs/features/FR-003-post-workstream-review.md), [FR-004](docs/specs/features/FR-004-validator-and-ci-pipeline.md).
- **JSON Schema:** [schemas/skill-manifest.schema.json](schemas/skill-manifest.schema.json) (Draft 2020-12 normalized skill frontmatter & derived metrics; `profile` / `project-context` schemas intentionally deferred to `0.3.0` / `0.4.0`).
- **Visual Documentation:** [spec-to-implementation.svg](docs/assets/diagrams/spec-to-implementation.svg).

### Changed
- Advanced [roadmap-timeline.svg](docs/assets/diagrams/roadmap-timeline.svg), [ROADMAP.md](ROADMAP.md), and [README.md](README.md) to `0.0.3` Complete / `0.1.0` Core Skill Alpha Next.

---

## [0.0.2] - 2026-12-26

### Added
- **Tier 4 — Skill Specification & Template:** [docs/skill-authoring-guide.md](docs/skill-authoring-guide.md) (aligned with `agentskills.io`, including `name` no-`--` rule, `< 500` lines rule, and 10-part contract), [templates/skill-template/SKILL.md](templates/skill-template/SKILL.md), and [templates/skill-template/references/README.md](templates/skill-template/references/README.md).
- **Risk, Trust & Compatibility Governance:** [docs/risk-and-trust-model.md](docs/risk-and-trust-model.md) (8 threats, trust boundaries, sensitive-domain policy, explicit non-claims) and [docs/compatibility.md](docs/compatibility.md) (evidence-only 7-dimension capability matrix; all agents honestly marked untested).
- **Evaluation Framework (`evals/`):** [evals/README.md](evals/README.md) (`Pass / Partial / Fail` + Hard-Fail Invariant Gates across M1–M4), 4 rubrics (`engineering-quality`, `adaptive-communication`, `project-context`, `interaction-friction`), 7 structured scenario specs (`S01`–`S07`), and `evals/results/.gitkeep`.
- **Visual Documentation:** 2 new minimalist infographic SVGs (`progressive-disclosure.svg`, `eval-framework.svg`).

### Changed
- Advanced [roadmap-timeline.svg](docs/assets/diagrams/roadmap-timeline.svg), [ROADMAP.md](ROADMAP.md), and [README.md](README.md) to `0.0.2` Complete / `0.0.3` Next.
- Updated [CONTRIBUTING.md](CONTRIBUTING.md) and [GOVERNANCE.md](GOVERNANCE.md) to link directly to the live authoring guide, template, and `evals/` framework.

---

## [0.0.1] - 2026-12-25

### Changed
- Consolidated `RIGHT_INTERACTION_IMPLEMENTATION_ROADMAP.md` into [ROADMAP.md](ROADMAP.md) as the single canonical roadmap (original draft preserved in Git history at `6ba91aa`).
- Reconciled unified version map (`0.0.1` → `1.0.0` + `1.1+`) and 4-tier risk model (`low`, `moderate`, `high`, `destructive`) across docs, templates, and SVG timeline.
- Improved micro-badge legibility in 4 SVG infographics (`10.5px` minimum badge text).

### Added
- [AGENTS.md](AGENTS.md) so AI agents working inside this repository follow RIAI's own conventions and invariants.
- ADR index ([docs/decisions/README.md](docs/decisions/README.md)) and template ([docs/decisions/0000-adr-template.md](docs/decisions/0000-adr-template.md)).
- Compatibility report issue template and issue template chooser config.
- Cross-platform local profile path notes in [docs/privacy-and-data.md](docs/privacy-and-data.md).
- **Tier 1 — Charter & Intent Governance:** `docs/problem-statement.md`, `docs/philosophy.md`, `docs/personas.md`, `docs/glossary.md`.
- **Tier 2 — Architecture, Policies & ADRs:** `docs/architecture.md`, `docs/governance/autonomy-and-boundaries.md`, `docs/governance/instruction-precedence.md`, `docs/privacy-and-data.md`, and ADRs `0001`–`0006`.
- **Tier 3 — Repository Governance:** `LICENSE` (MIT), updated `README.md`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `SECURITY.md`, `GOVERNANCE.md`, `ROADMAP.md`, `.gitignore`, and `.github/` issue/PR templates.
- **Visual Documentation:** 12 minimalist infographic SVGs in `docs/assets/diagrams/`.
