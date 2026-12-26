# FR-004: Static Validators, Fixtures & CI Pipeline

- **ID:** `FR-004`
- **Target Milestone:** `0.1.0`
- **Risk Tier:** `moderate`
- **Status:** Approved for `0.1.0`
- **Governing Refs:** [PRD](../prd-v0.1.md) · [TRD](../trd-v0.1.md) · [skill-authoring-guide.md](../../skill-authoring-guide.md) · [skill-manifest.schema.json](../../../schemas/skill-manifest.schema.json) · [AGENTS.md](../../../AGENTS.md)

---

## 1. Problem

Without automated static checks in CI, malformed frontmatter, broken relative links, nested `references/` directories, oversized `SKILL.md` files, invalid SVGs, or accidental `RIA` abbreviations can slip silently into `main`.

## 2. Scope & Non-Scope

**In scope:**
- `scripts/validate-skills.mjs` (zero-dependency Node.js `>= 20 LTS` ES module)
- `scripts/check-links.mjs` (zero-dependency Node.js `>= 20 LTS` ES module)
- `tests/validators/` unit tests + valid/invalid fixtures (`node --test`)
- `.github/workflows/validate.yml` (offline-safe PR + `main` check)

**Out of scope:**
- Third-party npm dependencies, build/bundle steps, or LLM-based automated eval execution in CI (deferred until post-`0.1.0` evidence warrants it).

## 3. Functional Requirements

- **`FR-004-01` (Skill Rules `SKL-001`–`SKL-011`):** Enforce every rule defined in [trd-v0.1.md](../trd-v0.1.md) §3.1, printing deterministic `<relative-path>:<line>: [<RULE-ID>] <message>` diagnostics.
- **`FR-004-02` (Strict YAML Subset):** Reject unsupported multi-line block scalars, anchors, and ambiguous syntax cleanly with an actionable single-line message.
- **`FR-004-03` (Link, Anchor, Naming & SVG Rules):** `check-links.mjs` enforces `LNK-001` (relative paths), `LNK-002` (heading `#anchor` slugs), `DOC-001` (no standalone `RIA` outside `AGENTS.md`), and `SVG-001` (`viewBox`, `role="img"`, `<title>`, `<desc>`, `font-size >= 10`, no `<script>` or external `http` hrefs).
- **`FR-004-04` (Deterministic Exit Codes):** `0` on pass, `1` on validation failure, `2` on CLI usage or IO error.
- **`FR-004-05` (Fixtures & Negative Tests):** Every rule `SKL-001`–`SKL-011` (critical path fixtures listed in [trd-v0.1.md](../trd-v0.1.md) §4) has at least one deliberately malformed fixture verified to fail with its expected rule ID—plus a minimal valid fixture verified to pass.
- **`FR-004-06` (Offline Least-Privilege CI):** `.github/workflows/validate.yml` uses `permissions: contents: read`, requires zero secrets or network access after checkout, and runs `validate-skills.mjs --strict`, `check-links.mjs`, `node --test`, and a `python3` stdlib `xml.etree.ElementTree` well-formedness check across `docs/assets/diagrams/*.svg` (`xmllint` optional locally).

## 4. Edge Cases & Failure Modes

- **`skills/` directory absent:** `validate-skills.mjs` exits `0` with explicit `"0 skills found"` notice; with `--strict`, exits `1`.
- **Empty or CRLF (`\r\n`) frontmatter:** Normalize `\r\n` to `\n` before parsing so Windows-authored contributions validate identically.
- **Heading punctuation in `#anchor` links:** Match GitHub heading slugging (lowercase, strip markdown formatting/punctuation, collapse spaces to `-`).

## 5. Acceptance Criteria

- [ ] Both scripts run offline on Node.js `>= 20 LTS` with zero `node_modules` installed.
- [ ] All valid/invalid fixtures pass `node --test tests/validators/*.test.mjs`.
- [ ] Deliberately introducing a broken link, invalid `--` slug, or `<script>` inside an SVG causes the validator to exit `1` with the matching rule ID.
- [ ] `.github/workflows/validate.yml` runs cleanly on PRs and pushes to `main`.

## 6. Evaluation & Verification Links

- **Test Suite:** `tests/validators/validate-skills.test.mjs`, `tests/validators/check-links.test.mjs` *(built in `0.1.0`)*
- **Governing Schema:** [schemas/skill-manifest.schema.json](../../../schemas/skill-manifest.schema.json)
