# ADR-0003: Separate User State and Project State

- **Status:** Superseded by [ADR-0007](0007-layered-local-profiles-and-guarded-updates.md)
- **Date:** 2026-12-25

## Context

Conflating *who is using the agent* with *how the project is built* breaks team collaboration, risks leaking personal profiles into Git, and causes agents to confuse familiarity with code quality.

## Decision

![Strict separation between local-only User Interaction Profile and optional Git-shareable Project Context](../assets/diagrams/state-separation.svg)

Maintain strict conceptual and storage separation between:
1. **User Interaction Profile** — personal, local-only, domain/concept evidence and communication preferences (`~/.config/right-interaction/profile.json` by default). Not committed to Git.
2. **Project Context** — facts about the codebase, architecture, conventions, and known risks (`.right-interaction/project-context.md` or `project.json`). Optionally committed to Git when sanitized.

## Consequences

- **Positive:** Teams can share project context without exposing or overwriting individual learning profiles.
- **Positive:** One user can work across multiple repos with consistent communication adaptation.
- **Negative / Trade-off:** Agents and docs must explicitly distinguish both locations and gracefully handle either or both being absent.
