# TRD — Technical Requirements Document (`0.1.0` Core Skill Alpha)

- **Status:** Draft Ready for `0.1.0` Implementation
- **Version Target:** `0.1.0` (Phases 5–7 in [ROADMAP.md](../../ROADMAP.md))
- **Runtime Baseline:** Node.js `>= 20 LTS` *(verified locally: `v26.13.1` / npm `11.20.0`)* — **zero external npm dependencies**
- **Governing Specs:** [skill-authoring-guide.md](../skill-authoring-guide.md) · [skill-manifest.schema.json](../../schemas/skill-manifest.schema.json) · [ADR-0001](../decisions/0001-agent-skills-first.md) · [ADR-0002](../decisions/0002-no-runtime-in-v1.md)

---

## 1. Core Skill Package Layout (`skills/right-interaction/`)

```text
skills/right-interaction/
├── SKILL.md                             # Target <= 250 lines (hard cap < 500)
└── references/                          # One level deep only; loaded on demand
    ├── systems-impact-and-invariants.md # 10 orthogonal break-nothing dimensions & falsification
    ├── interaction-protocol.md          # 10-step lifecycle, pre-mortem, action modes, fact tags
    ├── risk-calibration.md              # Multi-factor risk, blast-radius/rollback proofs, expand/contract
    └── post-workstream-review.md        # Diff-driven Step 9 audit & 4-bucket triage examples
```

- **Text-only guarantee:** No `scripts/` directory, no binaries, no `allowed-tools` frontmatter key.
- **Metadata contract:**
  - `name`: `right-interaction` (matches parent folder)
  - `license`: `MIT`
  - `metadata`: `{ author: "Sarthak2233", version: "0.1.0", maturity: "experimental", "riai-contract": "1.0" }`
  - `description`: non-empty, `<= 1024` chars, states *what* RIAI does, *when* to activate, and *when* to stay light/silent (trivial edits).
- **Mandatory 10 sections in `SKILL.md`:** Match [skill-authoring-guide.md](../skill-authoring-guide.md) §4 exactly so `validate-skills.mjs` checks them deterministically.

---

## 2. Supported YAML Frontmatter Subset (Zero-Dependency Parser)

To avoid third-party YAML packages in `0.1.0`, `scripts/validate-skills.mjs` accepts a strict, unambiguous subset of YAML between opening/closing `---` lines:

- Top-level scalar pairs: `key: value` or `key: "quoted value"` (single-line; no YAML anchors, aliases, merge keys, flow arrays, or inline comments after unquoted values that could alter strings).
- One-level nested map for `metadata:` (2-space indented `key: value` string pairs only).
- Multi-line folded/literal block scalars (`>` or `|`) **rejected cleanly** in `0.1.0` with an actionable error telling the author to use a single-line string—keeps cross-agent parsing 100% consistent.
- Normalized parsed object is validated against [schemas/skill-manifest.schema.json](../../schemas/skill-manifest.schema.json) rules.

---

## 3. Static Validators Specification (`scripts/`)

Both scripts are pure Node.js ES modules (`*.mjs`, built-in `node:fs`, `node:path`, `node:url` only).

### 3.1 `scripts/validate-skills.mjs`
- **CLI usage:** `node scripts/validate-skills.mjs [--root <dir>] [--strict]`
  - Default `--root`: `skills` (if `skills/` does not exist yet, exit `0` with explicit `"0 skills found"` note unless `--strict` is passed).
- **Exit codes:** `0` = all valid · `1` = one or more validation errors · `2` = invalid CLI flag or unreadable path.
- **Output format:** `<relative-path>:<line>: [<RULE-ID>] <message>` (deterministic sorted order).
- **Rules enforced:**

| Rule ID | Check |
|---|---|
| `SKL-001` | `SKILL.md` exists and starts with valid `---` YAML frontmatter delimiters |
| `SKL-002` | Required `name` present, `1–64` chars, matches `^[a-z0-9]+(-[a-z0-9]+)*$` (no `--`, no leading/trailing `-`) |
| `SKL-003` | `name` matches parent directory name exactly |
| `SKL-004` | Required `description` present, non-empty, `<= 1024` chars |
| `SKL-005` | Optional `compatibility`, if present, `<= 500` chars |
| `SKL-006` | `metadata.maturity`, if present, is one of `experimental`, `preview`, `stable`, `deprecated`; `metadata.riai-contract` is `"1.0"` |
| `SKL-007` | `allowed-tools` rejected in core (`right-interaction`) and warned/rejected unless explicitly allowed |
| `SKL-008` | `SKILL.md` line count strictly `< 500` lines (warning emitted above `350` lines) |
| `SKL-009` | All 10 mandatory RIAI contract headings appear (`Purpose`, `Activation`, `Inputs`, `Inspection`, `Reasoning`, `Interaction`, `Recommendation`, `Validation`, `Boundaries`, `References`) |
| `SKL-010` | Every local `references/*.md` link in `SKILL.md` exists; no nested subdirectories inside `references/`; no orphan unlinked files inside `references/` (excluding `README.md`); non-blocking warning emitted if a single reference exceeds `300` lines |
| `SKL-011` | `scripts/` directory forbidden inside `skills/right-interaction/` in v1.0 |

### 3.2 `scripts/check-links.mjs`
- **CLI usage:** `node scripts/check-links.mjs [--root <dir>]` (default `.`)
- **Exit codes:** `0` = pass · `1` = broken link, missing asset, bad anchor, stray `RIA`, or invalid SVG attribute · `2` = CLI/IO error.
- **Rules enforced:**
  - `LNK-001`: All relative Markdown links and image paths resolve to existing files (skipping `http://`, `https://`, `mailto:`, and `.git/`).
  - `LNK-002`: All `#anchor` fragments match a GitHub-style heading slug in the target document.
  - `DOC-001`: No standalone `RIA` abbreviation outside inline-code rule definitions in `AGENTS.md` and validator specs (exact regex `\bRIA\b`).
  - `SVG-001`: Every `docs/assets/diagrams/*.svg` includes `viewBox`, `role="img"`, `<title>`, `<desc>`, and all `font-size` values `>= 10` (plus no `<script>` or external `http` `href`/`xlink:href`).

---

## 4. Validator Test Fixtures (`tests/validators/`)

Using Node's built-in test runner (`node --test`):

```text
tests/validators/
├── validate-skills.test.mjs
├── check-links.test.mjs
└── fixtures/
    ├── valid-minimal/                  # Minimal passing skill
    ├── invalid-missing-frontmatter/    # Triggers SKL-001
    ├── invalid-double-hyphen/          # Triggers SKL-002 (bad--name)
    ├── invalid-folder-mismatch/        # Triggers SKL-003
    ├── invalid-overlong-description/   # Triggers SKL-004 (>1024 chars)
    ├── invalid-too-long-body/          # Triggers SKL-008 (>=500 lines)
    ├── invalid-missing-reference/      # Triggers SKL-010
    ├── invalid-nested-reference/       # Triggers SKL-010 (references/sub/a.md)
    └── invalid-core-scripts/           # Triggers SKL-011 (scripts/ forbidden in core)
```

---

## 5. CI Workflow Specification (`.github/workflows/validate.yml`)

- **Triggers:** `pull_request` and `push` to `main`.
- **Permissions:** `contents: read` (least privilege; no write tokens or secrets).
- **Runner & Node:** `ubuntu-latest`, pinned Node.js LTS (`22` LTS via `actions/setup-node` at implementation time; verify current LTS SHA/tag).
- **Steps (100% offline after checkout):**
  1. `node scripts/validate-skills.mjs --strict`
  2. `node scripts/check-links.mjs`
  3. `node --test tests/validators/*.test.mjs`
  4. `python3` stdlib `xml.etree.ElementTree` XML well-formedness check across `docs/assets/diagrams/*.svg` *(uses stdlib so CI stays offline on `ubuntu-latest` without `apt-get`; `xmllint --noout` remains optional locally)*

---

## 6. Distribution & Installation Verification (`0.1.0`)

Verified on `2026-12-26` against `skills@1.12.2` (`vercel-labs/skills`):

```bash
# Recommended on npm 11+ (avoids upstream EBADDEVENGINES devEngines check)
pnpm dlx skills add Sarthak2233/RIAI --list
pnpm dlx skills add Sarthak2233/RIAI --skill right-interaction
pnpm dlx skills add Sarthak2233/RIAI@v0.1.0 --skill right-interaction

# Alternative via npx (if npm version does not enforce devEngines: pnpm)
npx skills add Sarthak2233/RIAI --skill right-interaction
```

- **Observed caveat (`npm 11.20.0`):** `npx skills` fails with `EBADDEVENGINES` because the upstream `skills` package pins `pnpm` in `devEngines.packageManager`. Users without `pnpm` can copy `skills/right-interaction/` directly into `.agents/skills/right-interaction/` (zero Node/npm/pnpm required).

---

## 7. Deferred Schema Design Notes (`0.3.0` / `0.4.0`)

Intentionally **not** frozen as JSON Schema files yet to avoid premature lock-in:
- **`schemas/profile.schema.json` (`0.3.0`):** Must enforce `schema_version`, qualitative concept state enum (`unfamiliar`, `exposed`, `applied_with_guidance`, `demonstrated`), confidence enum, `last_evidence_at` ISO date, `additionalProperties` guard against raw transcripts/secrets, and user override precedence. See draft illustration in [ROADMAP.md](../../ROADMAP.md) §6.
- **`schemas/project-context.schema.json` (`0.4.0`):** Optional structured alternative alongside `.right-interaction/project-context.md`; strictly excludes user proficiency fields and secrets/credentials.
