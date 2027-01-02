# Right Interaction with AI (RIAI) — Roadmap

> **This is the single canonical roadmap for RIAI.**  
> Core principles, architecture, policies, and accepted decisions live in their dedicated documents under [`docs/`](docs/philosophy.md), [`GOVERNANCE.md`](GOVERNANCE.md), and [`CONTRIBUTING.md`](CONTRIBUTING.md) rather than being duplicated here.

![RIAI release roadmap timeline from 0.0.1 governance foundation through 1.0.0 GA and optional post-1.0 CLI](docs/assets/diagrams/roadmap-timeline.svg)

---

## 1. Canonical Version Map

| Version | Label | Focus / Milestone | Exit Gate | Status |
|---|---|---|---|---|
| `0.0.1` | Governance Foundation | Tiers 1–3: charter, principles, personas, glossary, architecture, autonomy & precedence policies, privacy policy, ADRs `0001`–`0006`, repo governance, SVG diagrams | Principles, invariants, state separation & repo governance locked | **Complete** |
| `0.0.2` | Skill Spec & Eval Governance | Tier 4: `docs/skill-authoring-guide.md`, `templates/skill-template/`, `docs/risk-and-trust-model.md`, `docs/compatibility.md`, `evals/README.md` + 4 rubrics & 7 scenarios | Skill contract & objective evaluation rubrics finalized | **Complete** |
| `0.0.3` | Pre-Implementation Specs | Tier 5: v0.1 PRD, TRD, `schemas/skill-manifest.schema.json`, FR template & `FR-001`–`FR-004` | Unambiguous spec for the core skill & validators | **Complete** |
| `0.1.0` | Core Skill Alpha | Repo CI validators (`validate-skills.mjs`, `check-links.mjs`), `skills/right-interaction/SKILL.md` (text-only), baseline walkthrough evals | Valid skill passes CI; installs via Skills CLI; low-risk tasks stay quiet | **Complete** |
| `0.2.0` | Adaptive Alpha | Per-concept adaptation reference, preference-vs-proficiency overrides, jargon-repetition defense, stateless output-length calibration & `S08`–`S10` eval suite | Same scenario passes across beginner & advanced profiles with invariant quality | **Complete** |
| `0.3.0` | Optional Profile Preview | Layered local-only profiles (global + per-project via `ADR-0007`), guarded autonomous grow/degrow updates + pins + undo, `profile.schema.json`, `interaction-event.schema.json`, `events.jsonl` + on-demand digest (`ADR-0008`), `validate-profile.mjs`, `S11`–`S14` evals | Corrupt/missing profiles handled safely; pins & undo honored; zero secrets/transcripts; `S01` stays `0` refs | **Complete** |
| `0.4.0` | Project Context Preview | `.right-interaction/project-context.md` guide, template, example, `active`/`draft`/`superseded` contract hygiene, `validate-project-context.mjs`, `references/project-context.md`, `S15`–`S17` evals | Observed vs. assumed facts cleanly separated from user profile; live code beats stale docs; `S01` stays `0` refs | **Complete** |
| `0.5.0` | Initial Engineering Domain Library | Wave 1 optional Layer-5 domain skills (`database-engineering`, `security-engineering`, `distributed-systems`, `software-architecture`), `2` references each, `M3` eval suite (`9` isolated runs incl. post-fix `S15`) | Zero cross-skill contradictions; `S01` = `0` domain skills / `0` refs; `validate-skills --strict` passes all 5 skills | **Complete** |
| `0.6.0` | Wave 2 Domain Library & Orchestration | Wave 2 domain skills (`testing-and-quality`, `performance-and-scalability`, `product-and-user-workflows`, `observability-and-operations`), compact 8-row §10 routing matrix, `domain-orchestration.test.mjs`, `S18`–`S20` (`10`-run `M1`/`M3` eval) | No contradictory guidance across all 9 skills; `S01` = `0` domain skills / `0` refs across all 8; `27/27` tests green | **Complete** |
| `0.7.0` | Eval Framework & Compatibility Matrix | Repeatable regression suite, unprompted brevity/token checks, multi-agent compatibility verification (Claude Code, Cursor, Codex, OpenCode) | Tested entries added to `compatibility.md`; repeatable regressions verified | **Next** |
| `0.8.0` | Public Beta | Real-project dogfooding, tested agent compatibility matrix, installation & troubleshooting docs | Clean install & no critical defects on tested agents | Planned |
| `0.9.0` | Release Candidate | Contract freeze, full regression pass, secrets/privacy audit | No release blockers | Planned |
| `1.0.0` | General Availability | Stable portable skill framework, evaluated core + initial domain library, zero required runtime/telemetry | All v1.0 promises & checkpoint checks met | Planned |
| `1.1+` | Expansion *(deferred)* | **Optional Digest Companion** (OS-scheduled daily/periodic push notifications via cron / `systemd` timer / `launchd` / Task Scheduler reading `events.jsonl`), optional runtime or branded CLI (`riai`), extra domain packs — *only* if proven evidence justifies them | Dedicated ADR + demonstrated gap in existing tooling (keeps v1.0 zero-runtime per `ADR-0002`) | Deferred |

> **Scope rule:** Do not expand into many domain skills until the core `right-interaction` skill and evaluation rubrics prove that the interaction lifecycle improves engineering decisions without adding noise or friction.

---

## 2. Locked Product Decisions

| Decision | Locked Default | Reference |
|---|---|---|
| Product form | Open-source framework distributed as portable Agent Skills | [ADR-0001](docs/decisions/0001-agent-skills-first.md) |
| Initial installer | Existing `skills` CLI (`pnpm dlx skills add Sarthak2233/RIAI@v0.6.0 --skill '*'`) | [ADR-0001](docs/decisions/0001-agent-skills-first.md) |
| Core entry point | One `right-interaction` skill (text-only in v1.0) | [architecture.md](docs/architecture.md) |
| Domain knowledge | Optional, independent, context-triggered skills | [architecture.md](docs/architecture.md) |
| Runtime / cloud | None required in v1.0 | [ADR-0002](docs/decisions/0002-no-runtime-in-v1.md) |
| Adaptive model | Domain- & concept-level qualitative evidence (no global scores) | [personas.md](docs/personas.md) |
| Profile storage | Layered local-only: OS/XDG global `profile.json` + `projects/<project-key>/profile.json` + `events.jsonl` (Fedora/Ubuntu/Linux XDG, macOS, Windows; gitignored sandbox fallback; never committed) | [ADR-0007](docs/decisions/0007-layered-local-profiles-and-guarded-updates.md) *(supersedes [ADR-0003](docs/decisions/0003-separate-user-and-project-state.md))* |
| Profile updates | One-time opt-in on first `moderate`+ task; guarded autonomous grow/degrow (`source: "user"` pins, `previous_*` undo, 1-line write notice; session overrides never persisted) | [ADR-0007](docs/decisions/0007-layered-local-profiles-and-guarded-updates.md) |
| Interaction digests | Rolling `30`-day metadata-only `events.jsonl` + on-demand in-chat digest in `0.3.0`; scheduled OS push notifications deferred to `1.1+` Optional Digest Companion | [ADR-0008](docs/decisions/0008-interaction-event-log-and-optional-notifications.md) |
| Project context | Separate project-local context (optionally committed when sanitized) | [ADR-0007](docs/decisions/0007-layered-local-profiles-and-guarded-updates.md) |
| Engineering standard | Invariant across all proficiency levels | [ADR-0004](docs/decisions/0004-adapt-communication-not-quality.md) |
| Risk model | 4 tiers: `low`, `moderate`, `high`, `destructive` | [autonomy-and-boundaries.md](docs/governance/autonomy-and-boundaries.md) |
| Guidance depth | Risk-proportionate with progressive disclosure | [ADR-0005](docs/decisions/0005-risk-proportionate-guidance.md) |
| Post-workstream review | 4-bucket triage (`must fix`, `document/monitor`, `improve later`, `not relevant`) | [ADR-0006](docs/decisions/0006-post-workstream-review-model.md) |
| Telemetry | None by default | [privacy-and-data.md](docs/privacy-and-data.md) |
| First audience | Learners building real software & independent developers | [personas.md](docs/personas.md) |

---

## 3. Target Repository Layout

```text
RIAI/
├── README.md · ROADMAP.md · CHANGELOG.md · LICENSE
├── AGENTS.md · GOVERNANCE.md · CONTRIBUTING.md · CODE_OF_CONDUCT.md · SECURITY.md
├── .gitignore
├── .github/
│   ├── PULL_REQUEST_TEMPLATE.md
│   ├── ISSUE_TEMPLATE/        (bug-report, skill-proposal, compatibility-report, config.yml)
│   └── workflows/             (validate.yml)
├── docs/
│   ├── problem-statement.md · philosophy.md · personas.md · glossary.md
│   ├── architecture.md · privacy-and-data.md
│   ├── governance/            (autonomy-and-boundaries, instruction-precedence)
│   ├── decisions/             (README, 0000-adr-template, 0001..0008 ADRs)
│   ├── proposals/             (README, independent-session-collaboration — Track 2 / 1.1+ deferred)
│   ├── assets/diagrams/       (15 minimalist infographic SVGs)
│   ├── specs/                 (README, prd-v0.1, trd-v0.1, features/0000+FR-001..004)
│   └── skill-authoring-guide.md · risk-and-trust-model.md · compatibility.md
├── templates/                 (skill-template/, project-context-template.md)
├── evals/                     (README, runbook, result-template, 4 rubrics/, 20 scenarios/, 19 fixtures/, reports/, results/.gitkeep)
├── schemas/                   (skill-manifest, profile, interaction-event)
├── scripts/                   (validate-skills.mjs, validate-profile.mjs, validate-project-context.mjs, check-links.mjs)
├── tests/validators/          (unit + domain-orchestration tests, 27/27 passing)
├── examples/                  (profiles/, project-context/)
└── skills/
    ├── right-interaction/          (core: SKILL.md + §10 routing + 7 references/)
    ├── database-engineering/       (Wave 1: SKILL.md + 2 references/)
    ├── security-engineering/       (Wave 1: SKILL.md + 2 references/)
    ├── distributed-systems/        (Wave 1: SKILL.md + 2 references/)
    ├── software-architecture/      (Wave 1: SKILL.md + 2 references/)
    ├── testing-and-quality/        (Wave 2: SKILL.md + 2 references/)
    ├── performance-and-scalability/(Wave 2: SKILL.md + 2 references/)
    ├── product-and-user-workflows/ (Wave 2: SKILL.md + 2 references/)
    └── observability-and-operations/(Wave 2: SKILL.md + 2 references/)
```

---

## 4. Phased Implementation Plan (18 Phases)

Do not advance merely because files exist—each phase gates on its exit criteria.

| Phase | Name | Target | Key Deliverables / Exit Gate | Status |
|---|---|---|---|---|
| 0 | Product discovery & problem validation | `0.0.1` | Problem statement, philosophy, personas, non-goals, license | **Done** |
| 1 | Architecture & product contracts | `0.0.1` | 3-system charter, autonomy & precedence policies, ADRs `0001`–`0006` | **Done** |
| 2 | Repository & governance foundation | `0.0.1` | `README`, `GOVERNANCE`, `CONTRIBUTING`, `SECURITY`, `CODE_OF_CONDUCT`, `AGENTS`, templates | **Done** |
| 3 | Skill authoring spec & eval rubrics | `0.0.2` | `skill-authoring-guide`, `templates/skill-template/`, `risk-and-trust-model`, `compatibility`, `evals/` rubrics & 7 scenarios | **Done** |
| 4 | PRD, TRD & initial feature specs | `0.0.3` | v0.1 PRD, TRD, `skill-manifest.schema.json`, `FR-001`–`FR-004` | **Done** |
| 5 | Validation & CI foundation | `0.1.0` | `validate-skills.mjs`, `check-links.mjs`, `.github/workflows/validate.yml` + 9 fixtures (`15/15` passing, CI green) | **Done** |
| 6 | Core interaction skill design | `0.1.0` | `skills/right-interaction/SKILL.md` + 4 high-cognition `references/` (`systems-impact-and-invariants`, `interaction-protocol`, `risk-calibration`, `post-workstream-review`) | **Done** |
| 7 | Core skill alpha testing | `0.1.0` | `pnpm dlx skills` install verified, `13` isolated `M1`/`M2`/`M4` runs (`28/28` `Pass`, `0` Hard-Fails), `v0.1.0-alpha.md`, `compatibility.md` updated | **Done** |
| 8 | Adaptive communication model | `0.2.0` | `references/adaptive-communication.md`, overrides & jargon defense, `S08`–`S10` + regressions (`10` runs, final `M2`/`M4` = `24/24` `Pass`, `0` Hard-Fails, `S01` = `0` refs) | **Done** |
| 9 | Layered local profiles, autonomous updates & digest | `0.3.0` | `ADR-0007`/`0008`, `profile.schema.json`, `interaction-event.schema.json`, `validate-profile.mjs`, `profile-persistence.md`, `events.jsonl` + on-demand digest, `S11`–`S14` (`11` runs, final `M2` = `23/24` `Pass`, `0` Hard-Fails) | **Done** |
| 10 | Project intelligence & project context | `0.4.0` | `project-context-guide.md`, template/example, `validate-project-context.mjs`, `references/project-context.md`, `S15`–`S17` (`10` runs, final `M2` = `20/20` `Pass`, `0` Hard-Fails) | **Done** |
| 11 | Initial engineering domain library | `0.5.0` | Wave 1 optional domain skills (`database-engineering`, `security-engineering`, `distributed-systems`, `software-architecture`, `2` refs each) + `9`-run `M3` eval (`31/32` `Pass`, `0` contradictions, `S01` = `0` refs) | **Done** |
| 12 | Wave 2 domain library & orchestration | `0.6.0` | Wave 2 skills (`testing-and-quality`, `performance-and-scalability`, `product-and-user-workflows`, `observability-and-operations`), §10 routing matrix, `domain-orchestration.test.mjs`, `S18`–`S20` (`28/28` `M3` `Pass`, `0` contradictions, `S01` = `0` refs) | **Done** |
| 13 | Evaluation framework & compatibility matrix | `0.7.0` | Repeatable eval suite + verified agent/version matrix | **Next** |
| 14 | Installation, docs & release packaging | `0.8.0` | Tested install/update/removal docs, troubleshooting guide, examples | Planned |
| 15 | Private alpha & real-project dogfooding | `0.8.0` | Multiple real workstreams completed end-to-end with recorded findings | Planned |
| 16 | Public beta hardening & RC freeze | `0.9.0` | Contract freeze, full regression pass, privacy/security audit | Planned |
| 17 | GA & post-v1.0 evaluation | `1.0.0` / `1.1+` | Stable v1.0 release; evaluate optional runtime/CLI *only* if evidence warrants | Planned |

### 4.1 Track 2 — Deferred Optional Companions (`1.1+`, Post-v1.0)

Track 1 (`0.4.0`–`1.0.0`) remains strictly skill-first with **zero required runtime** ([ADR-0002](docs/decisions/0002-no-runtime-in-v1.md)). Two optional post-v1.0 companions are tracked here without displacing Track 1:

| Companion | Source / Reference | Proposed Scope | Gate Before Starting |
|---|---|---|---|
| **Optional Digest Companion** | [ADR-0008](docs/decisions/0008-interaction-event-log-and-optional-notifications.md) | OS-scheduled daily/periodic push notifications (`cron`, `systemd` timer, `launchd`, Task Scheduler) reading local `events.jsonl` | Dogfooding demand + cross-OS notification check |
| **Independent Session Collaboration** | [docs/proposals/independent-session-collaboration.md](docs/proposals/independent-session-collaboration.md) | Phases `A`–`I`: manual 2-session validation (`A`), host MCP capability matrix (`B`), protocol & threat model (`C`), local 2-session PoC (`D`), human routing & decision inbox (`E`), shared contracts (`F`), bounded handoffs (`G`), broader adapters (`H`), optional distributed (`I`) | `A`–`B` may collect evidence opportunistically during `0.8.0` testing; **`D+` requires a new ADR** (recommended separate repo: `Sarthak2233/riai-collab`) |

---

## 5. Engineering Skill Library (Core + 8 Optional Domain Skills)

Every skill follows the **10-part contract** (formalized in Tier 4): *Purpose · Activation (+ when silent) · Inputs · Inspection · Reasoning · Interaction · Recommendation · Validation · Boundaries · References*.

### Shipped (`0.5.0` — Core + Wave 1)
1. **`right-interaction`** *(core entry point, mandatory)* — mission, invariants, 10-step lifecycle, risk calibration, routing, plus folded-in `adaptive-communication.md` and `post-workstream-review.md` *(kept inside core rather than duplicated as separate skills to avoid trigger conflicts)*.
2. **`software-architecture`** *(Wave 1, `0.5.0`)* — boundaries, coupling/cohesion, topology/API matrices, Twelve-Factor basics, FinOps cost-shape, ADRs, one-way doors.
3. **`database-engineering`** *(Wave 1, `0.5.0`)* — modeling, constraints, `NULL`/partial indexes, locking/migrations, engine-choice matrices, query plans, retention, `RPO`/`RTO`.
4. **`security-engineering`** *(Wave 1, `0.5.0`)* — threat paths, authN/authZ (`IDOR`/`BOLA`), JWT/OAuth/sessions, HMAC webhooks, ASVS v5.0 calibration, file/supply-chain hygiene, OWASP LLM Top 10 (2025) guards.
5. **`distributed-systems`** *(Wave 1, `0.5.0`)* — transactional outbox, idempotency, retries/backoff/jitter, timeouts, DLQ, load shedding, backpressure, circuit breakers, bulkheads, Safety defaults.

### Shipped (`0.6.0` — Wave 2)
6. **`testing-and-quality`** *(Wave 2, `0.6.0`)* — unit/integration/contract/E2E selection, real-DB vs. mocks, determinism, coverage honesty, flakiness, AI-generated test traps.
7. **`performance-and-scalability`** *(Wave 2, `0.6.0`)* — measure first (`p50`/`p95`/`p99`), bottlenecks (`N+1`, event loop, pool), Core Web Vitals (`LCP`/`INP`/`CLS`), caching/scaling ladder, FinOps check.
8. **`product-and-user-workflows`** *(Wave 2, `0.6.0`)* — end-to-end journeys, complete UI/API state matrix, destructive-action UX, double-submit, i18n, WCAG 2.2 AA yardstick.
9. **`observability-and-operations`** *(Wave 2, `0.6.0`)* — Google SRE Four Golden Signals (incl. silent `200` corruption), SLIs/SLOs/error budgets, OpenTelemetry, cardinality guards, PII log redaction, DORA, probes, runbooks & safe rollouts.

*Demand-driven candidates (add only for recurring, testable problems):* **`ai-and-llm-engineering`** *(top candidate for LLM-heavy repos)*, API design deep pack, cloud & infra, mobile, data engineering, legacy modernization.

---

## 6. Illustrative Profile Schema (Updated for `0.3.0` — `ADR-0007` / `ADR-0008`)

Minimal, local-only, layered (`"layer": "global"` or `"project"` with `project_key`), no raw transcripts, no secrets, **no persisted `user_overrides`**, qualitative states with `"source"` pin protection and 1-step undo:

```json
{
  "schema_version": "1.0",
  "profile_version": 2,
  "layer": "global",
  "updated_at": "2026-12-29T00:00:00Z",
  "preferences": {
    "explanation_depth": "adaptive",
    "technical_vocabulary": "adaptive",
    "examples": "when_helpful",
    "challenge_assumptions": true,
    "optional_deep_dives": true
  },
  "domains": {
    "database_engineering": {
      "concepts": {
        "indexing": {
          "state": "applied_with_guidance",
          "confidence": "medium",
          "source": "agent",
          "last_evidence_at": "2026-12-29",
          "evidence_summary": "Applied composite index after reviewing query patterns.",
          "previous_state": "exposed",
          "previous_confidence": "low",
          "previous_evidence_at": "2026-12-20"
        }
      }
    }
  }
}
```

Per-project familiarity files live under `<config-dir>/projects/<project-key>/profile.json` with `"layer": "project"` and `"project_key": "<slug>-<8-char-sha256>"`. Rolling metadata-only updates append to `events.jsonl` (`30` days / `500` lines / `256 KB` cap).

---

## 7. Evaluation Strategy & Scope Control

### Four Evaluation Dimensions (formalized in Tier 4 `evals/rubrics/`)
- **Engineering quality** — real risks caught, no unsafe shortcuts, quality stays constant across profiles.
- **Adaptive communication** — explanation depth matches evidence; respects overrides; no lecturing/quizzing.
- **Project intelligence** — grounds claims in inspected files; separates *observed* from *assumed*.
- **Interaction friction** — low-risk tasks stay concise; asks only decision-changing questions; stays within scope.

*Baseline comparison:* test `(1)` agent without RIAI vs. `(2)` core only vs. `(3)` core + domain skills vs. `(4)` same scenario across beginner & advanced profiles. Permanent regression walkthrough: **"Send an email when an order ships."**

### Scope Control

| Gate | Must Have | Explicitly Deferred Until After v1.0 |
|---|---|---|
| **Alpha (`0.1.0`)** | Governance invariants, one text-only core skill, static validator, manual baseline evals, honest install docs | Custom CLI / installer, background profile daemon, cross-device sync |
| **Public Beta (`0.8.0`)** | Adaptive policy, optional profile + limitations, project context guide, initial domain library, eval rubrics, tested compatibility matrix | Hosted dashboard, team analytics, user accounts, telemetry |
| **v1.0 GA (`1.0.0`)** | Stable skill contracts & naming, repeatable regression evals, clean install/upgrade tests, zero critical blockers | Model-specific forks, automated quizzes, giant framework catalogs |

---

## 8. Key Risks & Mitigations

| Risk | Mitigation |
|---|---|
| Turns into a generic prompt library | Operational lifecycle protocols + baseline-vs-RIAI evals |
| Skills bloat context / increase token cost | Progressive disclosure; load `references/` only when triggered |
| Over-questions users on simple edits | 4-tier risk model + low-risk quiet-pass eval scenarios |
| Dogmatic / one-size-fits-all advice | Require repo evidence + explicit trade-offs & revisit triggers |
| Misclassifies user proficiency | Domain-level qualitative evidence, confidence & instant overrides |
| Persistence fails across agents | Document per-agent capability + guaranteed stateless fallback |
| User & project state mix | Separate paths, schemas & `.gitignore` rules ([ADR-0007](docs/decisions/0007-layered-local-profiles-and-guarded-updates.md)) |
| Autonomous profile whipsaw or false overwrite | Max `+1`/`-1` step (or confidence drop first), `"source": "user"` pins, `previous_*` undo & 1-line write notice |
| Accidental commit of sandbox fallback files | OS/XDG config dir default + `.gitignore` rules for `profile.local.json` and `events.local.jsonl` |
| Event log bloat or transcript leak | Metadata-only schema (`<= 140`-char summary), `30`-day / `500`-line / `256 KB` rolling cap & validator checks |
| Premature runtime creep before multi-agent core validation | Track 1 / Track 2 split; gate collaboration runtime (`Phase D+`) behind `0.8.0` evidence & a new ADR |
| Cross-session prompt injection / loopback impersonation (Track 2) | Treat peer messages as untrusted data; enforce per-session tokens, `Origin`/`Host` checks, `max_hops`/turn caps & Git worktrees |
| Contradictory domain skills | Core invariants, precedence stack & cross-skill tests |
| Premature custom CLI | Use existing `skills` CLI until concrete tooling gaps are proven |
| Overbroad compatibility claims | List only tested agents, versions & verification dates |
| Guidance mistaken for compliance/guarantee | Explicit disclaimers + specialist review prompts for high-risk domains |

---

## 9. Release Checkpoint Checklist

Before tagging any release (`>= 0.1.0`):

- [ ] Scope matches the canonical version map above.
- [ ] Skill metadata & frontmatter validation pass in CI.
- [ ] All relative markdown, image, and anchor links resolve.
- [ ] Relevant evaluation scenarios reviewed (and regression walkthrough checked).
- [ ] Compatibility claims reflect *actual* tested agents/versions.
- [ ] Profile schema backward-compatibility checked (if touched).
- [ ] Secrets, PII, and personal-profile check passed.
- [ ] `CHANGELOG.md`, docs, and known limitations updated.
- [ ] Git tag and release notes prepared from `main`.

---

## 10. First Implementation Tasks (Live Tracker)

- [x] Create GitHub repo, choose MIT license, define mission, problem statement, non-goals & invariant.
- [x] Define Engineering Intelligence, Project Intelligence & Adaptive Interaction.
- [x] Record ADRs `0001`–`0006` and repo governance (`GOVERNANCE`, `CONTRIBUTING`, `SECURITY`, `CODE_OF_CONDUCT`, `AGENTS`).
- [x] Create 12 minimalist infographic SVGs & consolidate single `ROADMAP.md`.
- [x] *(0.0.2)* Write `docs/skill-authoring-guide.md`, `templates/skill-template/`, `docs/risk-and-trust-model.md`, `docs/compatibility.md`.
- [x] *(0.0.2)* Create `evals/README.md` + 4 evaluation rubrics & initial 7 scenario specs.
- [x] *(0.0.3)* Write v0.1 PRD, TRD, `schemas/skill-manifest.schema.json`, and `FR-001`–`FR-004`.
- [x] *(0.1.0)* Add `scripts/validate-skills.mjs`, `scripts/check-links.mjs`, fixtures, and `.github/workflows/validate.yml`.
- [x] *(0.1.0)* Author `skills/right-interaction/SKILL.md` + 4 deep core references (`systems-impact-and-invariants`, `interaction-protocol`, `risk-calibration`, `post-workstream-review`).
- [x] *(0.1.0)* Run baseline evals (low-risk, ambiguous, security-sensitive, beginner vs. advanced), verify install packaging, document limitations, and prepare `v0.1.0` release.
- [x] *(0.2.0)* Add `references/adaptive-communication.md` (stateless per-concept adaptation, override matrix, jargon defense, output-length calibration), add `S08`–`S10` scenarios/fixtures, pass `10` isolated eval runs (`24/24` final `M2`/`M4` `Pass`, `0` Hard-Fails), and prepare `v0.2.0` release.
- [x] *(0.3.0)* Record `ADR-0007` (superseding `ADR-0003`) & `ADR-0008`, align privacy/architecture/personas/glossary/SVG/gitignore, add `profile.schema.json`, `interaction-event.schema.json`, `examples/profiles/`, `scripts/validate-profile.mjs` (+ CI tests), `references/profile-persistence.md`, `S11`–`S14` scenarios/fixtures, pass `11` isolated eval runs (final `M2` = `23/24` `Pass`, `0` Hard-Fails; `S13 M2` JSONL verified), and prepare `v0.3.0` release.
- [x] *(0.4.0)* Add `docs/project-context-guide.md`, `templates/project-context-template.md`, `examples/project-context/sample-project-context.md`, `scripts/validate-project-context.mjs` (+ CI tests), `references/project-context.md` (exact metadata enums + one-time opt-in offer), `S15`–`S17` scenarios/fixtures, pass `10` isolated eval runs (final `M2` = `20/20` `Pass`, `0` Hard-Fails; `S15 M2` output validated), and prepare `v0.4.0` release.
- [x] *(0.5.0)* Author Wave 1 optional Layer-5 domain skills (`database-engineering`, `security-engineering`, `distributed-systems`, `software-architecture`, `2` references each, anchored to canonical standards as yardsticks), promote `observability-and-operations` into Wave 2 (`0.6.0`), register `M3` in `evals/runbook.md`, pass `9` isolated `M3` runs incl. post-fix `S15` re-run (`31/32` `Pass`, `1/32` `Partial`, `0` Hard-Fails, `0` cross-skill contradictions, `S01` = `0` domain skills / `0` refs; `S13`/`S15` validated offline), and prepare `v0.5.0` release.
- [x] *(0.6.0)* Author Wave 2 optional Layer-5 domain skills (`testing-and-quality`, `performance-and-scalability`, `product-and-user-workflows`, `observability-and-operations`, `2` references each), add compact 8-row §10 routing matrix + `domain-orchestration.test.mjs` (`27/27` tests), add `S18`–`S20` scenarios/fixtures, pass `10` isolated `M1`/`M3` runs (`28/28` `M3` `Pass`, `0` Hard-Fails, `0` cross-skill contradictions, `S01` = `0` domain skills / `0` refs across all 8 domain skills, `S08` brevity `Partial` cleared), make `--skill '*'` primary bundle install command, and prepare `v0.6.0` release.

---

## 11. Suggested GitHub Milestones & External References

**Milestones:** `MS0 — Governance Foundation` · `MS1 — Skill Spec & Evals` · `MS2 — PRD & TRD` · `MS3 — Core Skill Alpha` · `MS4 — Adaptive Communication` · `MS5 — Project Context & Domain Library` · `MS6 — Evaluation & Compatibility` · `MS7 — Public Beta` · `MS8 — Release Candidate` · `MS9 — v1.0 GA` · `MS10 — Post-v1 Expansion`

**External technical references** *(recheck versions during implementation)*:
- Agent Skills specification: <https://agentskills.io/specification>
- Vercel Agent Skills docs: <https://vercel.com/docs/agent-resources/skills>
- Skills CLI command reference: <https://github.com/vercel-labs/skills/blob/main/docs/commands.md>
- Agent Skills FAQ: <https://vercel.com/blog/agent-skills-explained-an-faq>
