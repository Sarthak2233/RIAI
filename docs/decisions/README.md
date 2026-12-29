# Architecture Decision Records (ADRs)

Durable decisions for **Right Interaction with AI (RIAI)**.  
Accepted ADRs are **immutable**—when a decision changes, add a new numbered ADR and mark the previous record `Superseded by ADR-NNNN`.

To propose a new ADR, copy [0000-adr-template.md](0000-adr-template.md).

| ADR | Title | Status | Date | Related |
|---|---|---|---|---|
| [0001](0001-agent-skills-first.md) | Agent-Skills-First Distribution | Accepted | 2026-12-25 | [ADR-0002](0002-no-runtime-in-v1.md), [architecture.md](../architecture.md) |
| [0002](0002-no-runtime-in-v1.md) | No Required Runtime or Cloud Service in v1.0 | Accepted | 2026-12-25 | [ADR-0001](0001-agent-skills-first.md), [privacy-and-data.md](../privacy-and-data.md) |
| [0003](0003-separate-user-and-project-state.md) | Separate User State and Project State | Superseded by [ADR-0007](0007-layered-local-profiles-and-guarded-updates.md) | 2026-12-25 | [privacy-and-data.md](../privacy-and-data.md), [personas.md](../personas.md) |
| [0004](0004-adapt-communication-not-quality.md) | Adapt Communication, Never Engineering Quality | Accepted | 2026-12-25 | [philosophy.md](../philosophy.md), [personas.md](../personas.md) |
| [0005](0005-risk-proportionate-guidance.md) | Risk-Proportionate Guidance | Accepted | 2026-12-25 | [autonomy-and-boundaries.md](../governance/autonomy-and-boundaries.md) |
| [0006](0006-post-workstream-review-model.md) | Post-Workstream Review Model | Accepted | 2026-12-25 | [architecture.md](../architecture.md), [ADR-0005](0005-risk-proportionate-guidance.md) |
| [0007](0007-layered-local-profiles-and-guarded-updates.md) | Layered Local Profiles and Guarded Autonomous Updates | Accepted | 2026-12-29 | [ADR-0003](0003-separate-user-and-project-state.md), [privacy-and-data.md](../privacy-and-data.md), [personas.md](../personas.md) |
| [0008](0008-interaction-event-log-and-optional-notifications.md) | Metadata-Only Interaction Event Log and Optional Scheduled Notifications | Accepted | 2026-12-29 | [ADR-0002](0002-no-runtime-in-v1.md), [ADR-0007](0007-layered-local-profiles-and-guarded-updates.md) |
