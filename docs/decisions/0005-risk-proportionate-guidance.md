# ADR-0005: Risk-Proportionate Guidance

- **Status:** Accepted
- **Date:** 2026-12-25

## Context

The biggest failure mode of engineering-review frameworks is friction: running a 10-question architecture audit on a typo fix wastes tokens, slows momentum, and causes users to uninstall the skill.

## Decision

![Risk-proportionate autonomy and approval escalation matrix from Low to Destructive](../assets/diagrams/risk-autonomy-matrix.svg)

Scale reasoning depth, reference loading, clarifying questions, and post-workstream review strictly according to the task's **Risk Tier** (`low`, `moderate`, `high`, `destructive`)—determined by user impact, security/privacy sensitivity, data-loss potential, reversibility, and system scope.

## Consequences

- **Positive:** Low-risk edits stay fast and quiet; high-risk workstreams get deep scrutiny.
- **Positive:** Progressive disclosure keeps context usage lean.
- **Negative / Trade-off:** Skills must define clear risk signals and explicitly specify *when to stay silent*.
