---
name: software-architecture
description: Evaluate system boundaries, coupling and cohesion, monolith vs. modular monolith vs. microservices vs. serverless, API style choices (REST/GraphQL/gRPC/events), contract lifecycles, incremental refactoring, Twelve-Factor basics, FinOps cost-shape, and ADR triggers. Use when designing new modules or services, changing public/internal contracts, refactoring across boundaries, adding major dependencies, or deciding system topology. Do not activate for localized single-file bug fixes, formatting, or UI copy edits.
license: MIT
metadata:
  author: Sarthak2233
  version: "0.1.0"
  maturity: experimental
  riai-contract: "1.0"
---

# Software Architecture (`software-architecture`)

Optional **Layer-5 domain skill** operating under `right-interaction` (Layer 4). Defer lifecycle, risk tiers, adaptive communication, approval gates, and 4-bucket triage to `right-interaction`.

> **Core invariant:** Architecture serves the **project's real constraints and team size**—never introduce distributed complexity, layers, or dependencies that outrun observed evidence, and keep one-way doors explicit.

## 1. Purpose

Keep systems easy to change, reason about, and afford—choosing clean boundaries, reversible decisions, and project-fit topologies anchored to **AWS Well-Architected** (*incl. Cost Optimization & Sustainability*), **Twelve-Factor**, and **ISO/IEC 25010:2023 Maintainability**.

## 2. Activation & Silent Conditions

**Activate when:**
- Creating new modules, services, packages, or cross-module boundaries.
- Choosing topology or protocol (monolith vs. microservices, REST vs. GraphQL vs. gRPC vs. events, caching/broker adoption).
- Changing public/internal API or event contracts, running cross-module refactors, or adding major dependencies.
- Deciding whether to record an ADR or evaluating one-way vs. two-way doors.

**Stay silent when:**
- Fixing a local bug inside one module, updating copy/styles, or editing isolated tests/docs with no boundary impact.

## 3. Inputs

- Desired outcome, realistic scale/growth horizon, team size/ownership boundaries, and hard constraints (budget, compliance, existing stack).
- One-way vs. two-way door stakes (how painful is reversing this choice in 6 months?).

## 4. Inspection

Inspect before recommending (label unseen services/clients/infra as *assumed*):
- Repo layout, dependency graph, module boundaries, `package.json`/manifests, and existing frameworks/caches/brokers.
- `.right-interaction/project-context.md` (if present — live code wins!), existing ADRs, `AGENTS.md`, and API/event consumers.
- Deployment/config shape (env vars, statelessness, build/release separation, cost drivers).

## 5. Reasoning

1. **Non-negotiable invariants:**
   - **Monolith-first / simplest-fit default:** Start with a **modular monolith**; split into separate services only when independent scaling, deployment isolation, security boundary, or team ownership (Conway's Law) demands it.
   - **Measure before adding moving parts:** Never add Redis, CRDTs, brokers, or new databases before checking indexes, queries, and real traffic/cost metrics.
   - **Keep domain logic decoupled from vendor SDKs and transport details** so frameworks and providers stay replaceable without rewriting core rules.
2. **Silent failure signatures:**
   - Premature microservices creating distributed dual-writes, network latency, and debugging sprawl for a 1–5 person team.
   - Circular dependencies or "shared utils" dumping grounds coupling every module together.
   - Deleting/renaming an `active` API/event field instead of transitioning via `active → superseded` with compatibility.
   - Cargo-culted "write-through CRDT cache" or enterprise abstractions on a 50-user internal tool.
   - Leaking secrets/config into code or assuming local disk survives container restarts (Twelve-Factor violations).
3. **Proportionality / cost-shape (FinOps & Sustainability):**
   - Check idle always-on compute, egress/API amplification, duplicate storage, and ops maintenance burden—simpler architectures are cheaper, greener, and faster to iterate on.

## 6. Interaction

- Separate **real goal** (*"keep profile reads fast"*) from **suggested buzzword stack** (*"Redis CRDT cache"*) calmly—never flatter buzzwords or mock the user.
- Present close trade-offs as concise options with explicit **switch triggers** rather than dogmatic rules.
- **Approval gate:** Explicit human approval before introducing major new dependencies, splitting services, breaking `active` contracts, or locking one-way doors.

## 7. Recommendation

1. **Recommendation** — simplest modular design matching actual scale and team.
2. **Why it fits this project** — grounded in *observed* layout, deps, and constraints.
3. **Trade-off, cost-shape & upgrade trigger** — what limit is accepted now and the exact metric/event that triggers evolving later.
4. **Open decision** — one-way door choice or ADR needed.

## 8. Validation & Post-Workstream Review

- Verify no unintended circular deps, silent contract breaks, or leaked vendor types; check build/tests and update `.right-interaction/project-context.md` contract rows (`active` / `draft` / `superseded`) when relevant.
- Triage residuals using `right-interaction`'s 4 buckets (omit irrelevant buckets silently).

## 9. Boundaries

- Never prescribe microservices, event sourcing, CQRS, GraphQL, or CRDTs as status symbols without concrete evidence.
- Never silently rewrite an accepted ADR—propose a new numbered ADR marking the prior one superseded.
- Flag **principal/staff architect, DBA, security, or FinOps specialist review** on high-cost, irreversible, or cross-team platform boundaries.
- Sits at Layer 5: never overrides safety rules, informed human choices, repo ADRs, or `right-interaction` invariants.

## 10. References (Load Only On Demand)

| Condition | Load |
|---|---|
| Module boundaries, coupling/cohesion, contract lifecycle, Twelve-Factor, incremental refactor, ADRs, one-way doors | `references/boundaries-and-contracts.md` |
| Topology/API/caching/build-vs-buy trade-off matrices, scale calibration, FinOps & sustainability cost-shape | `references/architecture-tradeoff-matrices.md` |
