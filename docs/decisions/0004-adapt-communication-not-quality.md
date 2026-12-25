# ADR-0004: Adapt Communication, Never Engineering Quality

- **Status:** Accepted
- **Date:** 2026-12-25

## Context

Adaptive systems often fall into a trap: giving simpler, weaker architectures or omitting security/reliability warnings for less experienced users. That directly contradicts RIAI's mission.

## Decision

![Flexible communication adaptations separated from invariant engineering standards](../assets/diagrams/invariant-split.svg)

User proficiency and preferences may adapt **communication** (vocabulary, explanation depth, analogies, framing, reminders), using **domain- and concept-level qualitative evidence**—never a single global score.

Engineering standards (**security, privacy, data integrity, reliability, testing honesty, maintainability, user agency**) remain **invariant** across all users.

## Consequences

- **Positive:** Learners receive strong engineering outcomes while building real technical judgment.
- **Positive:** Experienced engineers receive concise, high-signal analysis without filler.
- **Negative / Trade-off:** Evaluation rubrics must test the *same scenario* across beginner and advanced profiles to verify quality stays constant while communication adapts.
