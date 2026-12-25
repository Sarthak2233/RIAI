# Changelog

All notable changes to **Right Interaction with AI (RIAI)** will be documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html) starting at `0.1.0`.

---

## [Unreleased]

### Changed
- Consolidated `RIGHT_INTERACTION_IMPLEMENTATION_ROADMAP.md` into [ROADMAP.md](ROADMAP.md) as the single canonical roadmap (original draft preserved in Git history at `6ba91aa`).
- Reconciled unified version map (`0.0.1` → `1.0.0` + `1.1+`) and 4-tier risk model (`low`, `moderate`, `high`, `destructive`) across docs, templates, and SVG timeline.
- Improved micro-badge legibility in 4 SVG infographics (`10.5px` minimum badge text).

### Added
- [AGENTS.md](AGENTS.md) so AI agents working inside this repository follow RIAI's own conventions and invariants.
- ADR index ([docs/decisions/README.md](docs/decisions/README.md)) and template ([docs/decisions/0000-adr-template.md](docs/decisions/0000-adr-template.md)).
- Compatibility report issue template and issue template chooser config.
- Cross-platform local profile path notes in [docs/privacy-and-data.md](docs/privacy-and-data.md).

---

## [0.0.1] - 2026-12-25

### Added
- **Tier 1 — Charter & Intent Governance:** `docs/problem-statement.md`, `docs/philosophy.md`, `docs/personas.md`, `docs/glossary.md`.
- **Tier 2 — Architecture, Policies & ADRs:** `docs/architecture.md`, `docs/governance/autonomy-and-boundaries.md`, `docs/governance/instruction-precedence.md`, `docs/privacy-and-data.md`, and ADRs `0001`–`0006`.
- **Tier 3 — Repository Governance:** `LICENSE` (MIT), updated `README.md`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `SECURITY.md`, `GOVERNANCE.md`, `ROADMAP.md`, `.gitignore`, and `.github/` issue/PR templates.
- **Visual Documentation:** 12 minimalist infographic SVGs in `docs/assets/diagrams/`.
