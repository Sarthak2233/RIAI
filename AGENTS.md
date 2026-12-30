# AGENTS.md — Working Instructions for AI Coding Agents

Instructions for AI coding agents contributing to **Right Interaction with AI (RIAI)** itself.

This repository practices what it preaches. Follow [Instruction Precedence](docs/governance/instruction-precedence.md) and keep changes faithful to RIAI's core invariant:

> **Adapt the explanation, not the engineering standard.**

---

## Source of Truth

- **Mission & principles:** [docs/philosophy.md](docs/philosophy.md)
- **Canonical terminology:** [docs/glossary.md](docs/glossary.md)
- **System boundaries & lifecycle:** [docs/architecture.md](docs/architecture.md)
- **Autonomy & 4-tier risk model:** [docs/governance/autonomy-and-boundaries.md](docs/governance/autonomy-and-boundaries.md) (`low`, `moderate`, `high`, `destructive`)
- **Accepted decisions:** [docs/decisions/README.md](docs/decisions/README.md) — **never silently rewrite accepted ADRs**; supersede with a new numbered ADR
- **Single canonical roadmap:** [ROADMAP.md](ROADMAP.md) — do not create competing roadmap files
- **Future proposals (non-committed):** [docs/proposals/README.md](docs/proposals/README.md) — never override accepted ADRs, active specs, or `ROADMAP.md`

---

## Naming & Conventions

- Project name / abbreviation: **`RIAI`** (full title: *Right Interaction with AI*). Never use `RIA` (and use `riai`, never `rai`, for any illustrative CLI command).
- Repository slug: `Sarthak2233/RIAI`.
- Core skill slug: `right-interaction` (used inside skill paths such as `skills/right-interaction/` and config dirs such as `~/.config/right-interaction/`).
- Do not commit secrets, PII, or personal user profiles (`.right-interaction/user-profile.json`, `profile.local.json`).

---

## Documentation & SVG Rules

- Keep docs crisp, operational, and cross-linked with relative paths.
- Keep `docs/assets/diagrams/*.svg` self-contained (no external fonts, images, or scripts), accessible (`role="img"`, `<title>`, `<desc>`), and aligned to the existing minimalist palette (`#FAF9F6` canvas, `#0F172A` ink, `#2563EB` blue, `#0F766E` teal, `#B45309` amber, `#BE123C` rose).
- Keep micro-badge SVG font sizes `>= 10.5px` for laptop/mobile legibility.
- Avoid duplicating long policy text across files—link to the canonical document instead.

---

## Required Verification Before Finishing

1. Run XML validation on touched SVGs (`xmllint --noout docs/assets/diagrams/*.svg`) and visually inspect rendered previews when changing SVG layout/text.
2. Verify all relative Markdown links, image paths, and `#anchor` links resolve with zero broken references.
3. Confirm no unintended `RIA` standalone abbreviations or competing roadmap/policy definitions were introduced.
4. Update [CHANGELOG.md](CHANGELOG.md) when completing milestones or user-facing governance/skill changes.
5. Report honestly what was verified, what passed, what failed, and what was **not** checked.
