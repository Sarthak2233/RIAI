# Right Interaction with AI (RIAI)

> **Adapt the explanation, not the engineering standard.**

![Right Interaction with AI overview diagram showing user request flowing through Inspect, Surface, Adapt, and Review to better software](docs/assets/diagrams/hero-overview.svg)

**Right Interaction with AI (RIAI)** is an open, agent-agnostic engineering intelligence and interaction framework distributed as portable Agent Skills.

It helps AI coding agents guide users toward sound architectural, security, reliability, and product decisions—**especially when the user doesn't yet know which technical questions to ask.**

> [!NOTE]
> **Status:** **`0.6.0` Wave 2 Domain Library & Orchestration** — Full 9-skill framework: core (`skills/right-interaction/` + 7 deep on-demand references) **plus 8 optional Layer-5 domain skills** (`database-engineering`, `security-engineering`, `distributed-systems`, `software-architecture`, `testing-and-quality`, `performance-and-scalability`, `product-and-user-workflows`, `observability-and-operations`, `2` references each), compact §10 cross-skill routing matrix, automated orchestration CI test (`27/27` tests), layered local-only profiles (`ADR-0007`), metadata-only `events.jsonl` + on-demand digest (`ADR-0008`), optional `.right-interaction/project-context.md`, synthetic eval suite (`S01`–`S20`: `63` isolated runs across `0.1.0`–`0.6.0`, final `0.6.0` `M3` = `28/28` `Pass`, `0` Hard-Fails, `0` cross-skill contradictions, `S01` = `0` domain skills / `0` refs across all 8 domain skills), and `pnpm dlx skills` verified on Antigravity. Next milestone: **`0.7.0` Evaluation Framework & Compatibility Matrix**.

---

## Why RIAI Exists

AI coding agents can build complex software quickly, but they rarely challenge whether a literal request is right for the whole system. That creates a growing gap:

- **Technical knowledge gap:** Not knowing the CS concepts, failure modes, or terminology behind a feature request.
- **Contextual reasoning gap:** Missing how one change affects existing architecture, data integrity, security, or future scale.
- **Interaction gap:** Not knowing what constraints to set—or what to review after a workstream finishes.

**RIAI is not a prompt library and not a static checklist.** It equips the *agent* to inspect context first, surface hidden engineering decisions proportionally to risk, teach in context without lecturing, preserve user agency, and run targeted **post-workstream reviews**.

---

## Quick Install (`0.6.0` — Full 9-Skill Bundle)

Install the **entire RIAI bundle** (core `right-interaction` + all 8 Layer-5 domain skills) with one command — unused domain skills stay silent on simple edits (`S01` loads `0` domain skills and `0` refs):

```bash
# Recommended: install ALL 9 skills in one command (verified with skills@1.12.2)
pnpm dlx skills add Sarthak2233/RIAI@v0.6.0 --skill '*'

# Unpinned latest full bundle from main
pnpm dlx skills add Sarthak2233/RIAI --skill '*'

# Optional smaller install: core only (standalone-safe)
pnpm dlx skills add Sarthak2233/RIAI@v0.6.0 --skill right-interaction
```

- **Why `--skill '*'`?** Third-party `skills` CLI filters by `--skill <name>` when a repo holds separate skill folders. Using `--skill '*'` installs all **9** skills together so `right-interaction` §10 can route to every domain skill automatically with no slash commands needed.
- **Using `npx`?** `npx skills add Sarthak2233/RIAI@v0.6.0 --skill '*'` works unless `npm 11` hits `EBADDEVENGINES` (upstream `skills` pins `pnpm`; see [compatibility.md](docs/compatibility.md)).
- **No Node/npm/pnpm?** Copy the entire `skills/` folder contents directly into your agent's skills directory (e.g., `.agents/skills/`).

---

## Configure in Any Repo

RIAI works out of the box with zero runtime or config files. When adding it to an existing or new repo:

### 1. Keep it updated
- **Installed unpinned (`main`):** run `pnpm dlx skills check right-interaction`, then `pnpm dlx skills update right-interaction`. *(Note: `skills check` exits with code `1` when an update is available and prints `npx skills update` — use `pnpm dlx` on `npm 11`.)*
- **Installed pinned to a tag (e.g., `@v0.5.0`):** `skills check` only checks whether that tag moved, so upgrade explicitly by re-running `add` with the new tag:
  ```bash
  pnpm dlx skills add Sarthak2233/RIAI@v0.6.0 --skill '*'
  ```
- **Start a fresh agent chat** after installing or upgrading so the agent loads the new `SKILL.md` (`version: "0.6.0"`).

### 2. Optional repo pointer (`AGENTS.md` / `CLAUDE.md`)
Add a brief note in your project's agent instructions file so agents discover the skill consistently:

```markdown
## Engineering Interaction (RIAI)
- Use the `right-interaction` skill (`.agents/skills/right-interaction/SKILL.md`) for feature work, architecture, DB, security, reliability, performance, refactoring, and post-workstream reviews.
- Keep `low`-risk edits light and direct; never commit personal profile or event-log files.
```

### 3. Optional project context & local profile (`0.3.0`–`0.4.0`)
- **Team-shareable project context (`0.4.0`, optional):** copy [templates/project-context-template.md](templates/project-context-template.md) to `.right-interaction/project-context.md` (or ask your agent to draft it) — see [docs/project-context-guide.md](docs/project-context-guide.md) and validate offline with `node scripts/validate-project-context.mjs --file .right-interaction/project-context.md`. Live code always beats stale docs; never store secrets, PII, or personal proficiency in it.
- **Personal local profile (`0.3.0`, opt-in only):** If you want per-topic progress remembered across chats (without committing personal state to Git):
- **Default OS paths (outside the repo):**
  - **Linux / XDG** *(Fedora, Ubuntu, Debian, Arch, NixOS, WSL, etc.)*: `$XDG_CONFIG_HOME/right-interaction/` *(defaults to `~/.config/right-interaction/`)*
  - **macOS:** `~/Library/Application Support/right-interaction/`
  - **Windows:** `%APPDATA%\right-interaction\`
  - Files: `profile.json` (global portable concepts), `projects/<project-key>/profile.json` (repo familiarity), `events.jsonl` (rolling `30`-day metadata-only log; see [schemas/](schemas/profile.schema.json) and `examples/profiles/`).
- **If your agent sandbox blocks writes outside the repo**, add this to `.gitignore` before using the local fallback:
  ```gitignore
  # Personal RIAI local state (never commit)
  .right-interaction/profile.local.json
  .right-interaction/events.local.jsonl
  ```
- You can optionally check your local files offline from a clone of RIAI using `node scripts/validate-profile.mjs --file <path>` and `--events <path>` (zero dependencies, `Node.js >= 20 LTS`).

### 4. Copy-Paste Prompt for Your Agent (Install & Configure)

Paste this into your AI coding agent inside the target repository:

```text
Install and configure the Right Interaction with AI (`right-interaction`) skill in this repository safely:

1. Install or upgrade to the full `v0.6.0` bundle (all 9 skills):
   - Run `pnpm dlx skills add Sarthak2233/RIAI@v0.6.0 --skill '*'` (tell me first if `pnpm` is unavailable so I can approve copying all folders from `skills/` manually).
   - Do NOT pass `--bypass-audit` without asking me first; if a security audit prompt appears (e.g., cached Snyk finding on skills.sh), pause and show it to me.
   - Verify `.agents/skills/right-interaction/SKILL.md` (`version: "0.6.0"`), all 7 files under `references/`, and all 8 domain skills (`database-engineering`, `security-engineering`, `distributed-systems`, `software-architecture`, `testing-and-quality`, `performance-and-scalability`, `product-and-user-workflows`, `observability-and-operations`) exist (and check whether another agent folder in this repo, like `.claude/`, needs the same skills linked/updated).
2. Add the two `.gitignore` lines below (create `.gitignore` only if missing; never overwrite existing rules):
   .right-interaction/profile.local.json
   .right-interaction/events.local.jsonl
3. Propose (do not silently overwrite) adding a short 2-bullet RIAI pointer to this repo's `AGENTS.md` / `CLAUDE.md` if one exists, and ask me before editing it.
4. Do NOT create any personal profile or write anything outside this repo until I explicitly opt in. Once you finish, ask me whether I want to opt in to local profile tracking under my OS config dir (Linux XDG — Fedora/Ubuntu/Debian/Arch/NixOS/WSL: `$XDG_CONFIG_HOME/right-interaction/`, macOS: `~/Library/Application Support/right-interaction/`, Windows: `%APPDATA%\right-interaction\`), or the gitignored `.right-interaction/*.local.*` fallback if your sandbox blocks home-dir access. Never store secrets, PII, or raw transcripts.
5. Report honestly what you installed, edited, verified, and skipped, and remind me to start a fresh chat so `v0.6.0` loads.
```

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
  - [ADR-0003: Separate User State and Project State *(superseded by ADR-0007)*](docs/decisions/0003-separate-user-and-project-state.md)
  - [ADR-0004: Adapt Communication, Never Engineering Quality](docs/decisions/0004-adapt-communication-not-quality.md)
  - [ADR-0005: Risk-Proportionate Guidance](docs/decisions/0005-risk-proportionate-guidance.md)
  - [ADR-0006: Post-Workstream Review Model](docs/decisions/0006-post-workstream-review-model.md)
  - [ADR-0007: Layered Local Profiles and Guarded Autonomous Updates](docs/decisions/0007-layered-local-profiles-and-guarded-updates.md)
  - [ADR-0008: Metadata-Only Interaction Event Log and Optional Notifications](docs/decisions/0008-interaction-event-log-and-optional-notifications.md)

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
- [Evaluation Framework](evals/README.md) — 4 rubrics, 4 baseline modes & 20 scenario specs (`S01`–`S20`)
- [Project Context Guide](docs/project-context-guide.md) & [Template](templates/project-context-template.md) — optional `.right-interaction/project-context.md` contract (`0.4.0`)

### Tier 5 — Pre-Implementation Specs (`0.0.3`)
- [Specs Index & Traceability Matrix](docs/specs/README.md)
- [v0.1 PRD](docs/specs/prd-v0.1.md) — user stories, scope, non-goals & release gate
- [v0.1 TRD](docs/specs/trd-v0.1.md) — core skill layout, zero-dependency validators, CI & install commands
- Schemas: [Skill Manifest](schemas/skill-manifest.schema.json) · [Layered Profile](schemas/profile.schema.json) · [Interaction Event](schemas/interaction-event.schema.json) (Draft 2020-12)
- Feature Requirement Specs: [FR Template](docs/specs/features/0000-fr-template.md) · [FR-001](docs/specs/features/FR-001-core-interaction-lifecycle.md) · [FR-002](docs/specs/features/FR-002-risk-calibration-and-gates.md) · [FR-003](docs/specs/features/FR-003-post-workstream-review.md) · [FR-004](docs/specs/features/FR-004-validator-and-ci-pipeline.md)
- **Future Proposals (`1.1+` Deferred):** [Proposals Index](docs/proposals/README.md) · [Independent Session Collaboration](docs/proposals/independent-session-collaboration.md)

---

### Skills, Examples & Validation (`0.6.0` Wave 2 Domain Library & Orchestration)
- [Core Skill (`right-interaction`)](skills/right-interaction/SKILL.md) — text-only entry point + compact §10 routing matrix + 7 deep on-demand references ([systems impact & invariants](skills/right-interaction/references/systems-impact-and-invariants.md), [interaction protocol](skills/right-interaction/references/interaction-protocol.md), [adaptive communication](skills/right-interaction/references/adaptive-communication.md), [profile persistence & digest](skills/right-interaction/references/profile-persistence.md), [project context & contracts](skills/right-interaction/references/project-context.md), [risk calibration](skills/right-interaction/references/risk-calibration.md), [post-workstream review](skills/right-interaction/references/post-workstream-review.md))
- Optional Layer-5 domain skills (`experimental`, `2` on-demand references each, zero scripts):
  - **Wave 1 (`0.5.0`):** [database-engineering](skills/database-engineering/SKILL.md) (`migrations-and-locking`, `engine-choice-and-integrity`) · [security-engineering](skills/security-engineering/SKILL.md) (`threat-modeling-and-auth`, `owasp-asvs-and-ai-guards`) · [distributed-systems](skills/distributed-systems/SKILL.md) (`reliability-and-outbox`, `resilience-and-backpressure`) · [software-architecture](skills/software-architecture/SKILL.md) (`boundaries-and-contracts`, `architecture-tradeoff-matrices`)
  - **Wave 2 (`0.6.0`):** [testing-and-quality](skills/testing-and-quality/SKILL.md) (`test-strategy-and-pyramids`, `coverage-flakiness-and-gates`) · [performance-and-scalability](skills/performance-and-scalability/SKILL.md) (`profiling-and-bottlenecks`, `caching-and-scaling-triggers`) · [product-and-user-workflows](skills/product-and-user-workflows/SKILL.md) (`journeys-states-and-ux`, `accessibility-and-wcag`) · [observability-and-operations](skills/observability-and-operations/SKILL.md) (`golden-signals-and-telemetry`, `rollouts-alerts-and-runbooks`)
- Examples: `examples/profiles/` (starter/mixed global, project, sample events) · `examples/project-context/sample-project-context.md`
- Static validators (`Node.js >= 20 LTS`, zero deps): `scripts/validate-skills.mjs`, `scripts/validate-profile.mjs`, `scripts/validate-project-context.mjs`, `scripts/check-links.mjs`, `tests/validators/` (incl. `domain-orchestration.test.mjs`, `27/27` tests), `.github/workflows/validate.yml`
- Evaluation reports: [evals/reports/v0.6.0-wave2-orchestration.md](evals/reports/v0.6.0-wave2-orchestration.md) (`0.6.0`) · [evals/reports/v0.5.0-domain-library.md](evals/reports/v0.5.0-domain-library.md) (`0.5.0` `M3`) · [evals/reports/v0.4.0-project-context-preview.md](evals/reports/v0.4.0-project-context-preview.md) (`0.4.0`) · [evals/reports/v0.3.0-profile-preview.md](evals/reports/v0.3.0-profile-preview.md) (`0.3.0`) · [evals/reports/v0.2.0-adaptive-alpha.md](evals/reports/v0.2.0-adaptive-alpha.md) (`0.2.0`) · [evals/reports/v0.1.0-alpha.md](evals/reports/v0.1.0-alpha.md) (`0.1.0`)

---

## Limitations (Current Phase)

- `skills/right-interaction/` (`0.6.0`) and the 8 optional domain skills (`0.1.0`) are currently `experimental` (local profile R/W and `.right-interaction/project-context.md` are **optional/opt-in** with automatic stateless/live-inspection fallback, and progress digests are **on-demand only** — zero background scheduler in v1.0) and verified on **Antigravity** (read-only isolated subagents) only; Claude Code, Cursor, Codex, and OpenCode remain `Not yet tested` in [compatibility.md](docs/compatibility.md).
- `npx skills` hits `EBADDEVENGINES` on `npm 11.20.0` (upstream `skills` package requirement); use `pnpm dlx skills` or manual copy.
- RIAI guidance does not replace formal security audits, legal/compliance reviews, or specialist sign-off on high-impact systems (auth, payments, PII, production infrastructure).

---

## License

[MIT](LICENSE) © 2026 Sarthak2233 (Right Interaction with AI)
