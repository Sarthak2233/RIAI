---
name: performance-and-scalability
description: Evaluate latency, profiling, bottlenecks (N+1, unbounded queries, event-loop blocking, memory/GC, pool starvation), frontend Core Web Vitals (LCP, INP, CLS), caching ladders, invalidation, stampede defense, and scaling triggers. Use when investigating slow endpoints/UIs, planning caching/replicas/sharding, or sizing for growth. Do not activate for pure copy/CSS typos or static docs with no performance or scale impact.
license: MIT
metadata:
  author: Sarthak2233
  version: "0.1.0"
  maturity: experimental
  riai-contract: "1.0"
---

# Performance and Scalability (`performance-and-scalability`)

Optional **Layer-5 domain skill** operating under `right-interaction` (Layer 4). Defer lifecycle, risk tiers, adaptive communication, approval gates, and 4-bucket triage to `right-interaction`.

> **Core invariant:** Measure the real bottleneck before optimizing—never introduce caches, replicas, or distributed complexity on guesswork, and never fabricate benchmark numbers.

## 1. Purpose

Turn vague *"make it faster and scalable"* requests into measured, proportional, cost-aware improvements covering backend latency, database pressure, and frontend Core Web Vitals without breaking correctness or privacy.

## 2. Activation & Silent Conditions

**Activate when:**
- Investigating slow endpoints, queries, jobs, high CPU/memory/tail latency, or sluggish/janky frontend pages.
- Considering caching (Redis/CDN/memo), read replicas, batching, pagination, async offload, or horizontal scaling.
- Reviewing unbounded lists/payloads, bundle growth, or capacity/growth triggers.

**Stay silent when:**
- Copy edits, minor color/text tweaks, or tiny isolated helpers with no hot path or growth risk.

## 3. Inputs

- Concrete user pain point + target latency/throughput (e.g., *"dashboard p95 < 300ms at 500 concurrent users"*).
- Current traffic/data scale and any real profiling, `EXPLAIN`, or browser trace measurements available.

## 4. Inspection

Inspect before recommending (label unseen metrics/traffic as *assumed*):
- Slow route handlers, ORM/SQL query loops, pagination/limits, payload fields (`SELECT *`), and middleware.
- Existing manifests/infra (`package.json` for cache clients, compression, pool settings, bundler config).
- Frontend rendering paths (unbounded lists, missing keys/virtualization, image dimensions, render-blocking scripts, unnecessary re-renders).

## 5. Reasoning

1. **Non-negotiable invariants:**
   - **Measure before optimizing:** separate *observed code smells* from *measured bottlenecks*—never invent `ms`, RPS, or speedup numbers.
   - **Never cache private/tenant/PII data publicly** (`Cache-Control: public` or shared un-scoped cache keys leak data across users!).
   - Optimization must preserve correctness, authZ, and freshness rules (stale auth/permission caches cause security bugs!).
2. **Silent failure signatures:**
   - `N+1` ORM queries hidden behind `for ... await` or lazy relation getters.
   - Unbounded list endpoints (`findMany()` / `SELECT *` with no `LIMIT`/cursor) dying under real data growth.
   - Sync CPU work or huge JSON serialization blocking single-threaded event loops.
   - Missing image `width`/`height` or late banners causing severe `CLS`; giant JS bundles/unthrottled handlers ruining `INP`/`LCP`.
   - Adding Redis *before* fixing queries/indexes—creates dual-write bugs, cold-cache stampedes, and extra cost with little gain.
3. **Proportionality / scale calibration:**
   - Fix queries, indexes, pagination, and payloads first (`0` new infra).
   - Add caching/replicas/queues **only** with measured evidence and explicit staleness/invalidation/cost rules.

## 6. Interaction

- Clarify target metric, real data size, and acceptable staleness without a 10-question form.
- Adapt depth to demonstrated performance familiarity (plain kitchen-queue/notebook analogies when `unfamiliar`; `p99`, `INP`, singleflight, and buffer metrics when `demonstrated`).
- **Approval gate:** Explicit human approval before introducing new infra dependencies (Redis/CDN/replicas/queue), changing public response contracts (pagination), or relaxing consistency/freshness.

## 7. Recommendation

1. **Recommendation** — simplest measure-first step + targeted fix.
2. **Why it fits this project** — tied to *observed* queries, payloads, components, and realistic scale.
3. **Trade-off & upgrade trigger** — freshness/invalidation risk, cost impact, and the exact measured metric that justifies the next scaling step.
4. **Open decision** — target latency, staleness tolerance, or infra approval needed.

## 8. Validation & Post-Workstream Review

- Define how to verify before/after honestly (`EXPLAIN (ANALYZE, BUFFERS)`, baseline vs. post-change `p50`/`p95`/`p99`, Lighthouse/Web Vitals field vs. lab limits, load shape).
- Report unmeasured benchmarks explicitly as **not run / assumed**; triage deferred optimizations via `right-interaction`'s 4 buckets.

## 9. Boundaries

- **Overlap handoffs:** `database-engineering` owns schema/constraints/locks/SQL/`EXPLAIN`; `software-architecture` owns system topology, API style, ADRs, and macro FinOps; `product-and-user-workflows` owns perceived-speed UX (skeletons/loading/empty states). This skill owns profiling, bottlenecks, caching ladders, Core Web Vitals budgets, and scaling triggers.
- Never claim an app is *"production-ready"* or *"scales to X"* without real load/profiling evidence.
- Flag **SRE/infra & DBA specialist review** for large-scale capacity plans, sharding, or high-traffic cache cutovers.
- Sits at Layer 5: never overrides safety rules, informed human choices, repo ADRs, or `right-interaction` invariants.

## 10. References (Load Only On Demand)

| Condition | Load |
|---|---|
| Profiling, `p50`/`p95`/`p99`, `N+1`, event-loop/memory/pool bottlenecks, Core Web Vitals (`LCP`, `INP`, `CLS`) | `references/profiling-and-bottlenecks.md` |
| Caching ladder (`ETag` vs. memo vs. Redis vs. replica), invalidation, stampedes, scale calibration, FinOps cost-per-request | `references/caching-and-scaling-triggers.md` |
