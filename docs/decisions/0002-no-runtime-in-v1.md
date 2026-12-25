# ADR-0002: No Required Runtime or Cloud Service in v1.0

- **Status:** Accepted
- **Date:** 2026-12-25

## Context

It is tempting to build a companion CLI daemon, MCP server, or hosted profile service to manage state and evaluations. Doing so before validating whether the core interaction methodology actually improves engineering decisions adds infrastructure, security, and privacy burden prematurely.

## Decision

v1.0 requires **no runtime daemon, no remote server, no account, and no telemetry**. Small repository validation scripts (e.g., linting skill frontmatter and checking relative links in CI) are allowed for development quality, not as a user runtime requirement.

## Consequences

- **Positive:** Zero operational cost, privacy-by-default, works offline and across constrained agent sandboxes.
- **Positive:** Keeps focus on proving decision quality, adaptive explanation, and post-workstream review value.
- **Negative / Trade-off:** Cross-session profile persistence relies on agent file access and careful schema rules instead of a deterministic local daemon.
- **Revisit trigger:** Consider an optional post-v1.0 runtime only when deterministic state migrations, cross-agent sync, or automated evaluation harnesses demonstrably justify it—and keep skills useful without it.
