# ADR-0001: Agent-Skills-First Distribution

- **Status:** Accepted
- **Date:** 2026-12-25

## Context

Users build software across many AI coding agents (Claude Code, Cursor, Codex, OpenCode, and others). Building a proprietary agent wrapper, plugin ecosystem, or custom installer from day one would slow validation of RIAI's core methodology and lock users into one vendor.

## Decision

Distribute RIAI as **portable, open-source Agent Skills** (`SKILL.md` plus optional on-demand `references/` and `assets/`), using existing Agent Skills discovery/installation tooling rather than building a custom installer first.

## Consequences

- **Positive:** Fast path to real-world use, agent-agnostic design, minimal maintenance overhead, zero vendor lock-in.
- **Positive:** Forces core guidance to be crisp, structured, and verifiable as plain Markdown.
- **Negative / Trade-off:** Agent capabilities vary (file access, persistence, explicit vs. contextual invocation). RIAI must maintain an honest compatibility matrix rather than claiming identical behavior everywhere.
- **Revisit trigger:** Build a custom CLI/installer only after concrete limitations of existing skills tooling block verified user needs (post-v1.0).
